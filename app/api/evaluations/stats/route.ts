import { NextResponse } from 'next/server';
import { getStatistics, getAllEvaluations } from '@/lib/database';

export async function GET() {
  try {
    const stats = getStatistics();
    const recentEvaluations = getAllEvaluations();

    return NextResponse.json({
      statistics: stats,
      evaluations: recentEvaluations
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch statistics' },
      { status: 500 }
    );
  }
}
