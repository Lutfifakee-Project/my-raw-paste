import { NextRequest, NextResponse } from 'next/server'

// Perlu deklarasi ulang karena di file terpisah
const pasteStore = new Map<string, { content: string; createdAt: number }>()

// HACK: Kita perlu akses store yang sama
// Untuk sementara, gunakan global
declare global {
  var __pasteStore: Map<string, { content: string; createdAt: number }> | undefined
}

const getStore = () => {
  if (!global.__pasteStore) {
    global.__pasteStore = new Map()
  }
  return global.__pasteStore
}

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const id = params.id
  const store = getStore()
  const paste = store.get(id)

  if (!paste) {
    return new NextResponse('Paste not found', { status: 404 })
  }

  return new NextResponse(paste.content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-cache, no-store, must-revalidate'
    }
  })
}
