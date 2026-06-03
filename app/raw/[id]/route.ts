import { neon } from '@neondatabase/serverless';
import { NextRequest, NextResponse } from 'next/server';

const sql = neon(process.env.POSTGRES_URL!);

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const result = await sql`
      SELECT content FROM pastes WHERE id = ${id}
    `;
    
    if (result.length === 0) {
      return new NextResponse('Paste not found', { status: 404 });
    }

    return new NextResponse(result[0].content, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache, no-store, must-revalidate'
      }
    });
  } catch (error) {
    console.error('Raw fetch error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
