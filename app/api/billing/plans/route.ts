import { NextResponse } from 'next/server';
import { readData } from '@/lib/db';
import { Plan } from '@/lib/types';

export async function GET() {
  try {
    const plans = await readData<Plan>('plans.json');

    return NextResponse.json(
      { success: true, data: plans },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get plans error:', error);
    return NextResponse.json(
      { success: false, error: 'An error occurred while fetching plans' },
      { status: 500 }
    );
  }
}
