'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function PastePage({ params }: { params: Promise<{ id: string }> }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [id, setId] = useState<string | null>(null)

  useEffect(() => {
    // Unwrap params Promise
    params.then((resolvedParams) => {
      setId(resolvedParams.id)
    }).catch((err) => {
      setError(err.message)
      setLoading(false)
    })
  }, [params])

  useEffect(() => {
    if (!id) return

    fetch(`/api/paste?id=${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Paste not found')
        return res.json()
      })
      .then(data => setContent(data.content))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  const handleCopy = () => {
    navigator.clipboard.writeText(content)
    alert('Copied!')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-red-600">Error: {error}</div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-4 pb-4 border-b">
            <h1 className="text-xl font-semibold">
              Paste ID: {id}
            </h1>
            <div className="space-x-2">
              <Link
                href={`/raw/${id}`}
                target="_blank"
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
              >
                Raw
              </Link>
              <button
                onClick={handleCopy}
                className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
              >
                Copy
              </button>
              <Link
                href="/"
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
              >
                New Paste
              </Link>
            </div>
          </div>
          
          <pre className="bg-gray-50 p-4 rounded-lg overflow-x-auto text-sm font-mono whitespace-pre-wrap">
            {content}
          </pre>
        </div>
      </div>
    </main>
  )
}
