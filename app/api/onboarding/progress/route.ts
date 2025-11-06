import { NextRequest, NextResponse } from 'next/server';
import { withAuth, AuthenticatedRequest } from '@/lib/middleware';
import { findById, updateById } from '@/lib/db';
import { User } from '@/lib/types';

async function handleGET(req: AuthenticatedRequest) {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID not found' },
        { status: 400 }
      );
    }

    const user = await findById<User>('users.json', userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: user.onboarding },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get onboarding progress error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while fetching onboarding progress' },
      { status: 500 }
    );
  }
}

async function handlePUT(req: AuthenticatedRequest) {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID not found' },
        { status: 400 }
      );
    }

    const updates = await req.json();

    const user = await findById<User>('users.json', userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    const updatedOnboarding = {
      ...user.onboarding,
      ...updates
    };

    const updatedUser = await updateById<User>('users.json', userId, {
      onboarding: updatedOnboarding
    });

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, error: 'Failed to update onboarding progress' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: updatedUser.onboarding,
        message: 'Onboarding progress updated successfully'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update onboarding progress error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while updating onboarding progress' },
      { status: 500 }
    );
  }
}

export const GET = withAuth(handleGET);
export const PUT = withAuth(handlePUT);
