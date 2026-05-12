import { NextRequest, NextResponse } from 'next/server'

// Simpan data di memori
const pasteStore = new Map<string, { content: string; createdAt: number }>()

function generateId(): string {
  return Math.random().toString(36).substring(2, 8)
}

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json()
    
    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: 'Content is required' }, { status: 400 })
    }

    const id = generateId()
    pasteStore.set(id, {
      content: content.trim(),
      createdAt: Date.now()
    })

    return NextResponse.json({ id, url: `/paste/${id}` })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save paste' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get('id')
  
  if (!id) {
    return NextResponse.json({ error: 'ID required' }, { status: 400 })
  }

  const paste = pasteStore.get(id)
  
  if (!paste) {
    return NextResponse.json({ error: 'Paste not found' }, { status: 404 })
  }

  return NextResponse.json({ content: paste.content })
}
