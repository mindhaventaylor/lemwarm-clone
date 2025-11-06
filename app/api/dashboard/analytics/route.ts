import { NextRequest, NextResponse } from 'next/server';
import { withAuth, AuthenticatedRequest } from '@/lib/middleware';
import { findById, filterByField } from '@/lib/db';
import { User, EmailAccount, DashboardAnalytics, Activity } from '@/lib/types';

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
    const emailAccounts = await filterByField<EmailAccount>('emailAccounts.json', 'userId', userId);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate analytics
    const totalEmailsSent = emailAccounts.reduce((sum, acc) => sum + acc.stats.emailsSent, 0);
    const totalEmailsReceived = emailAccounts.reduce((sum, acc) => sum + acc.stats.emailsReceived, 0);
    const averageOpenRate = emailAccounts.length > 0
      ? emailAccounts.reduce((sum, acc) => sum + acc.stats.openRate, 0) / emailAccounts.length
      : 0;
    const averageReplyRate = emailAccounts.length > 0
      ? emailAccounts.reduce((sum, acc) => sum + acc.stats.replyRate, 0) / emailAccounts.length
      : 0;
    const averageBounceRate = emailAccounts.length > 0
      ? emailAccounts.reduce((sum, acc) => sum + acc.stats.bounceRate, 0) / emailAccounts.length
      : 0;
    const averageDeliverabilityScore = emailAccounts.length > 0
      ? emailAccounts.reduce((sum, acc) => sum + acc.deliverabilityScore, 0) / emailAccounts.length
      : 0;
    const averageWarmupProgress = emailAccounts.length > 0
      ? emailAccounts.reduce((sum, acc) => sum + acc.warmupProgress, 0) / emailAccounts.length
      : 0;

    // Calculate DNS health score
    let dnsHealthScore = 0;
    let totalDnsRecords = 0;
    emailAccounts.forEach(acc => {
      const dnsStatuses = [
        acc.dnsRecords.spf.status,
        acc.dnsRecords.dkim.status,
        acc.dnsRecords.dmarc.status,
        acc.dnsRecords.mx.status
      ];
      dnsStatuses.forEach(status => {
        totalDnsRecords++;
        if (status === 'valid') dnsHealthScore += 25;
        else if (status === 'warning') dnsHealthScore += 15;
      });
    });
    dnsHealthScore = totalDnsRecords > 0 ? Math.round(dnsHealthScore / totalDnsRecords) : 0;

    // Generate recent activity
    const recentActivity: Activity[] = [
      {
        id: 'act_001',
        type: 'warmup_milestone',
        description: `Warmup progress reached ${Math.round(averageWarmupProgress)}%`,
        timestamp: new Date().toISOString(),
        status: 'success'
      },
      {
        id: 'act_002',
        type: 'email_sent',
        description: `${totalEmailsSent} emails sent this month`,
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        status: 'success'
      },
      {
        id: 'act_003',
        type: 'dns_check',
        description: 'DNS records verified successfully',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        status: dnsHealthScore > 80 ? 'success' : 'warning'
      }
    ];

    const analytics: DashboardAnalytics = {
      userId,
      deliverabilityScore: Math.round(averageDeliverabilityScore),
      totalEmailsSent,
      totalEmailsReceived,
      averageOpenRate: Math.round(averageOpenRate * 10) / 10,
      averageReplyRate: Math.round(averageReplyRate * 10) / 10,
      averageBounceRate: Math.round(averageBounceRate * 10) / 10,
      activeEmailAccounts: emailAccounts.filter(acc => acc.status === 'active').length,
      warmupProgress: Math.round(averageWarmupProgress),
      dnsHealthScore,
      recentActivity
    };

    return NextResponse.json(
      { success: true, data: analytics },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get analytics error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while fetching analytics' },
      { status: 500 }
    );
  }
}

export const GET = withAuth(handleGET);
