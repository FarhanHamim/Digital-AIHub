'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Calendar, Tag, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { format } from 'date-fns'
import { galleryPhotos, GalleryPhoto } from '@/data/gallery'

export default function GalleryPhotoDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [photo, setPhoto] = useState(galleryPhotos.find(p => p.id === id))
  const [imageLoaded, setImageLoaded] = useState(false)

  useEffect(() => {
    if (!photo) {
      router.push('/media-events')
    }
  }, [photo, router])

  if (!photo) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Photo Not Found</h1>
          <p className="text-text-dark mb-6">The photo you're looking for doesn't exist.</p>
          <Link href="/media-events" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Media & Events
          </Link>
        </div>
      </div>
    )
  }

  // Find related photos (same category)
  const relatedPhotos = galleryPhotos
    .filter(p => p.category === photo.category && p.id !== photo.id)
    .slice(0, 3)

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-6xl mx-auto">
        <Link href="/media-events" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Media & Events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Photo Display */}
          <div className="card-modern mb-8 p-0 overflow-hidden">
            <div className="relative w-full aspect-video bg-gray-100">
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-undp-blue"></div>
                </div>
              )}
              <Image
                src={photo.imageUrl}
                alt={photo.title}
                fill
                className="object-cover"
                onLoad={() => setImageLoaded(true)}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
              />
            </div>
          </div>

          {/* Photo Info */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-lg text-xs font-semibold">
                {photo.category}
              </span>
              <div className="flex items-center space-x-1 text-sm text-gray-600">
                <Calendar size={14} />
                <span>{format(new Date(photo.date), 'MMMM d, yyyy')}</span>
              </div>
            </div>

            <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-4">
              {photo.title}
            </h1>

            <p className="text-lg text-text-dark leading-relaxed">
              {photo.description}
            </p>
          </div>

          {/* Related Photos */}
          {relatedPhotos.length > 0 && (
            <div className="mb-8">
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
                More from {photo.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {relatedPhotos.map((relatedPhoto, index) => (
                  <Link
                    key={relatedPhoto.id}
                    href={`/media-events/gallery/${relatedPhoto.id}`}
                    className="group"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="card-modern p-0 overflow-hidden"
                    >
                      <div className="relative w-full aspect-square bg-gray-100">
                        <Image
                          src={relatedPhoto.imageUrl}
                          alt={relatedPhoto.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 400px"
                        />
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-text-dark mb-1 group-hover:text-undp-blue transition-colors line-clamp-2">
                          {relatedPhoto.title}
                        </h3>
                        <p className="text-xs text-gray-600">{format(new Date(relatedPhoto.date), 'MMM d, yyyy')}</p>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back Link */}
          <div className="text-center">
            <Link href="/media-events" className="btn-secondary inline-flex items-center">
              <ArrowLeft className="mr-2" size={18} />
              Back to Gallery
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

