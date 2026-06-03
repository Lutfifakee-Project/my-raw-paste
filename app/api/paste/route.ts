import { neon } from '@neondatabase/serverless';
import { NextRequest, NextResponse } from 'next/server';

const sql = neon(process.env.POSTGRES_URL!);

function generateId(): string {
  return Math.random().toString(36).substring(2, 8);
}

// Inisialisasi tabel (opsional, untuk development)
async function ensureTable() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS pastes (
        id TEXT PRIMARY KEY,
        content TEXT NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `;
  } catch (error) {
    console.error('Table creation error:', error);
  }
}

// Panggil sekali saat startup (untuk development)
if (process.env.NODE_ENV === 'development') {
  ensureTable();
}

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json();
    
    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 });
    }

    const id = generateId();
    
    await sql`
      INSERT INTO pastes (id, content) 
      VALUES (${id}, ${content})
    `;

    return NextResponse.json({ id, url: `/paste/${id}` });
  } catch (error) {
    console.error('Save error:', error);
    return NextResponse.json({ error: 'Failed to save paste' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id');
  
  if (!id) {
    return NextResponse.json({ error: 'ID required' }, { status: 400 });
  }

  try {
    const result = await sql`
      SELECT content FROM pastes WHERE id = ${id}
    `;
    
    if (result.length === 0) {
      return NextResponse.json({ error: 'Paste not found' }, { status: 404 });
    }

    return NextResponse.json({ content: result[0].content });
  } catch (error) {
    console.error('Fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch paste' }, { status: 500 });
  }
}
