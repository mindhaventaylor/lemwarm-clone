import { NextRequest, NextResponse } from 'next/server';
import { hashPassword, generateToken, generateId } from '@/lib/auth';
import { create, findByField } from '@/lib/db';
import { User, RegisterData, AuthResponse } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const data: RegisterData = await req.json();
    const { email, password, firstName, lastName, company } = data;

    // Validate required fields
    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { success: false, error: 'All required fields must be provided' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = await findByField<User>('users.json', 'email', email);

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new user
    const newUser: User = {
      id: generateId('user'),
      email,
      password: hashedPassword,
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      role: 'member',
      emailVerified: false,
      company,
      createdAt: new Date().toISOString(),
      subscription: {
        plan: 'essential',
        status: 'trial',
        billingCycle: 'monthly',
        startDate: new Date().toISOString(),
        nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        amount: 0
      },
      onboarding: {
        emailVerified: false,
        planSelected: false,
        emailProviderConnected: false,
        warmupStarted: false,
        currentStep: 1
      }
    };

    await create('users.json', newUser);

    // Generate JWT token
    const token = generateToken({
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    // Create response with cookie
    const response = NextResponse.json<AuthResponse>(
      {
        success: true,
        message: 'Registration successful',
        user: userWithoutPassword,
        token
      },
      { status: 201 }
    );

    // Set HTTP-only cookie
    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7 // 7 days
    });

    return response;
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred during registration' },
      { status: 500 }
    );
  }
}
