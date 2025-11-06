import { NextRequest, NextResponse } from 'next/server';
import { withAuth, AuthenticatedRequest } from '@/lib/middleware';
import { filterByField, create, updateById, generateId } from '@/lib/db';
import { EmailAccount } from '@/lib/types';

async function handleGET(req: AuthenticatedRequest) {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID not found' },
        { status: 400 }
      );
    }

    const accounts = await filterByField<EmailAccount>('emailAccounts.json', 'userId', userId);

    return NextResponse.json(
      { success: true, data: accounts },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get email accounts error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while fetching email accounts' },
      { status: 500 }
    );
  }
}

async function handlePOST(req: AuthenticatedRequest) {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID not found' },
        { status: 400 }
      );
    }

    const { email, provider } = await req.json();

    if (!email || !provider) {
      return NextResponse.json(
        { success: false, error: 'Email and provider are required' },
        { status: 400 }
      );
    }

    const newAccount: EmailAccount = {
      id: generateId('email'),
      userId,
      email,
      provider,
      status: 'active',
      connected: true,
      warmupStatus: 'not_started',
      warmupProgress: 0,
      deliverabilityScore: 0,
      dnsRecords: {
        spf: { status: 'missing' },
        dkim: { status: 'missing' },
        dmarc: { status: 'missing' },
        mx: { status: 'missing' }
      },
      stats: {
        emailsSent: 0,
        emailsReceived: 0,
        openRate: 0,
        replyRate: 0,
        bounceRate: 0
      },
      connectedAt: new Date().toISOString(),
      lastWarmupEmail: new Date().toISOString()
    };

    await create('emailAccounts.json', newAccount);

    return NextResponse.json(
      { success: true, data: newAccount, message: 'Email account connected successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Connect email account error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while connecting email account' },
      { status: 500 }
    );
  }
}

export const GET = withAuth(handleGET);
export const POST = withAuth(handlePOST);
