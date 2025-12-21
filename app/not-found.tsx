import Link from 'next/link'
import { Home, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light flex items-center justify-center">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="font-header text-6xl sm:text-8xl font-extrabold mb-4">
            <span className="bg-gradient-to-r from-undp-blue to-undp-dark-blue bg-clip-text text-transparent">
              404
            </span>
          </h1>
          <h2 className="font-header text-2xl sm:text-3xl font-bold text-undp-dark-blue mb-4">
            Page Not Found
          </h2>
          <p className="text-text-dark text-lg mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>

        <div className="card-modern space-y-6">
          <div className="space-y-4">
            <Link href="/" className="btn-primary inline-flex items-center">
              <Home className="mr-2" size={20} />
              Go to Homepage
            </Link>
            <Link href="/sitemap" className="btn-secondary inline-flex items-center ml-4">
              <Search className="mr-2" size={20} />
              View Sitemap
            </Link>
          </div>

          <div className="pt-6 border-t border-gray-200">
            <p className="text-sm text-text-dark mb-4">Popular pages:</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/services" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                Services & Products
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/portfolio" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                Portfolio
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/learning" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                Learning
              </Link>
              <span className="text-gray-300">•</span>
              <Link href="/request-support" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                Request Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

