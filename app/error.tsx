'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertCircle, Home, RefreshCw } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <AlertCircle className="mx-auto mb-4 text-red-500" size={64} />
        <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">
          Something went wrong!
        </h1>
        <p className="text-text-dark mb-8">
          We encountered an unexpected error. Please try again or contact support if the problem persists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-primary inline-flex items-center justify-center"
          >
            <RefreshCw className="mr-2" size={18} />
            Try Again
          </button>
          <Link href="/" className="btn-secondary inline-flex items-center justify-center">
            <Home className="mr-2" size={18} />
            Go Home
          </Link>
        </div>
      </div>
    </div>
  )
}

