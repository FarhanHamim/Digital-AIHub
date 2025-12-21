'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Tag, User, Share2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { newsItems } from '@/data/news'

export default function NewsDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [newsItem, setNewsItem] = useState(newsItems.find(item => item.id === id))

  useEffect(() => {
    if (!newsItem) {
      router.push('/media-events')
    }
  }, [newsItem, router])

  if (!newsItem) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Article Not Found</h1>
          <p className="text-text-dark mb-6">The article you're looking for doesn't exist.</p>
          <Link href="/media-events" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Media & Events
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/media-events" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Media & Events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-lg text-xs font-semibold">
                {newsItem.category}
              </span>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Calendar size={14} />
                <span>{format(new Date(newsItem.date), 'MMMM d, yyyy')}</span>
              </div>
              {newsItem.author && (
                <div className="flex items-center space-x-1 text-sm text-gray-600">
                  <User size={14} />
                  <span>{newsItem.author}</span>
                </div>
              )}
            </div>

            <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-6">
              {newsItem.title}
            </h1>

            {newsItem.tags && newsItem.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {newsItem.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
                  >
                    <Tag size={12} />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="card-modern prose prose-lg max-w-none">
            <div className="text-text-dark leading-relaxed whitespace-pre-line">
              {newsItem.content.split('\n').map((paragraph, idx) => {
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={idx} className="font-header text-2xl font-bold text-undp-dark-blue mt-8 mb-4">
                      {paragraph.replace('## ', '')}
                    </h2>
                  )
                }
                if (paragraph.startsWith('### ')) {
                  return (
                    <h3 key={idx} className="font-header text-xl font-bold text-undp-dark-blue mt-6 mb-3">
                      {paragraph.replace('### ', '')}
                    </h3>
                  )
                }
                if (paragraph.startsWith('- ')) {
                  return (
                    <li key={idx} className="ml-6 mb-2">
                      {paragraph.replace('- ', '')}
                    </li>
                  )
                }
                if (paragraph.trim() === '') {
                  return <br key={idx} />
                }
                return (
                  <p key={idx} className="mb-4">
                    {paragraph}
                  </p>
                )
              })}
            </div>
          </div>

          {/* Share Section */}
          <div className="card-modern mt-8 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Share2 className="text-undp-blue" size={20} />
                <span className="font-semibold text-text-dark">Share this article</span>
              </div>
              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: newsItem.title,
                        text: newsItem.excerpt,
                        url: window.location.href,
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                      alert('Link copied to clipboard!')
                    }
                  }}
                  className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg text-sm font-semibold text-text-dark hover:border-undp-blue hover:text-undp-blue transition-all"
                >
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Related Links */}
          <div className="mt-8 text-center">
            <Link href="/media-events" className="btn-secondary inline-flex items-center">
              <ArrowLeft className="mr-2" size={18} />
              View All News & Events
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

