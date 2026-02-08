import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;
    
    // Read from public folder
    const filePath = path.join(process.cwd(), 'public', filename);
    const code = await fs.readFile(filePath, 'utf8');
    
    return new NextResponse(code, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  } catch (error) {
    console.error('Error reading file:', error);
    return new NextResponse('// Code file not found. Please ensure Dart files are in the public folder.', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    });
  }
}

// Enable static generation for common files
export const dynamic = 'force-static';
export const revalidate = 3600; // Revalidate every hour
