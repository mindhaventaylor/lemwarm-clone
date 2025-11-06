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
      { success: true, data: user.subscription },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get subscription error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while fetching subscription' },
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

    const { plan, billingCycle } = await req.json();

    if (!plan || !billingCycle) {
      return NextResponse.json(
        { success: false, error: 'Plan and billing cycle are required' },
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

    // Calculate amount based on plan and billing cycle
    const prices: Record<string, Record<string, number>> = {
      essential: { monthly: 24, quarterly: 72, yearly: 288 },
      smart: { monthly: 40, quarterly: 120, yearly: 480 }
    };

    const amount = prices[plan]?.[billingCycle] || 0;

    // Update subscription
    const updatedSubscription = {
      plan,
      status: 'active' as const,
      billingCycle,
      startDate: new Date().toISOString(),
      nextBillingDate: new Date(
        Date.now() + (billingCycle === 'monthly' ? 30 : billingCycle === 'quarterly' ? 90 : 365) * 24 * 60 * 60 * 1000
      ).toISOString(),
      amount
    };

    // Update onboarding progress
    const updatedOnboarding = {
      ...user.onboarding,
      planSelected: true,
      currentStep: Math.max(user.onboarding.currentStep, 2)
    };

    const updatedUser = await updateById<User>('users.json', userId, {
      subscription: updatedSubscription,
      onboarding: updatedOnboarding
    });

    if (!updatedUser) {
      return NextResponse.json(
        { success: false, error: 'Failed to update subscription' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: updatedUser.subscription,
        message: 'Subscription updated successfully'
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Update subscription error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while updating subscription' },
      { status: 500 }
    );
  }
}

export const GET = withAuth(handleGET);
export const PUT = withAuth(handlePUT);
