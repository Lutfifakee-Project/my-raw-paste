'use client'

import { useState } from 'react'

export default function Home() {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ id: string; url: string } | null>(null)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/paste', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to save')

      setResult(data)
      setContent('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8">
          Raw Paste Sederhana
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tempelkan teks atau kode Anda di sini..."
            className="w-full h-64 p-4 border rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
          
          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
          >
            {loading ? 'Menyimpan...' : 'Buat Paste'}
          </button>
        </form>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg">
            Error: {error}
          </div>
        )}

        {result && (
          <div className="mt-4 p-4 bg-green-100 rounded-lg">
            <p className="font-semibold mb-2">✅ Paste berhasil dibuat!</p>
            <div className="space-y-2">
              <div>
                <span className="text-sm text-gray-600">Link paste: </span>
                <a 
                  href={`/paste/${result.id}`}
                  target="_blank"
                  className="text-blue-600 hover:underline break-all"
                >
                  {`${window.location.origin}/paste/${result.id}`}
                </a>
              </div>
              <div>
                <span className="text-sm text-gray-600">Link raw: </span>
                <a 
                  href={`/raw/${result.id}`}
                  target="_blank"
                  className="text-blue-600 hover:underline break-all"
                >
                  {`${window.location.origin}/raw/${result.id}`}
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
