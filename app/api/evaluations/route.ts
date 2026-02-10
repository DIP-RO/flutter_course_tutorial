import { NextRequest, NextResponse } from 'next/server';
import { insertEvaluation } from '@/lib/database';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const { name, email, lesson_id, lesson_title, rating, understanding, difficulty } = body;

    if (!name || !email || !lesson_id || !lesson_title || !rating || !understanding || !difficulty) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate rating (1-5)
    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    // Insert evaluation
    const result = insertEvaluation({
      name,
      email,
      lesson_id: parseInt(lesson_id),
      lesson_title,
      rating: parseInt(rating),
      understanding,
      difficulty,
      completion_time: body.completion_time,
      comments: body.comments,
      code_sample: body.code_sample
    });

    return NextResponse.json({
      success: true,
      message: 'Evaluation submitted successfully!',
      id: result.lastInsertRowid
    });
  } catch (error) {
    console.error('Error submitting evaluation:', error);
    return NextResponse.json(
      { error: 'Failed to submit evaluation' },
      { status: 500 }
    );
  }
}
