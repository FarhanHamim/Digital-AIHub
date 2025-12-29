'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Download, FileText, BookOpen, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { getSavedResources, trackDownload, type SavedResource } from '@/lib/userActivity'

export default function Resources() {
  const [resources, setResources] = useState<SavedResource[]>([])

  useEffect(() => {
    loadResources()

    // Listen for saved resources updates
    const handleResourcesUpdate = () => {
      loadResources()
    }
    
    window.addEventListener('savedResourcesUpdated', handleResourcesUpdate)

    return () => {
      window.removeEventListener('savedResourcesUpdated', handleResourcesUpdate)
    }
  }, [])

  const loadResources = () => {
    const savedResources = getSavedResources()
    setResources(savedResources)
  }

  const handleDownload = (resource: SavedResource) => {
    // Track the download activity
    trackDownload(resource.title, resource.id, resource.type, resource.downloadUrl)
    
    // Trigger download
    if (resource.downloadUrl) {
      const link = document.createElement('a')
      link.href = resource.downloadUrl
      link.download = resource.title
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <Download className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl font-extrabold text-undp-dark-blue">
              My Resources
            </h1>
          </div>

          <p className="text-text-dark mb-6">
            Resources you've downloaded and saved for easy access.
          </p>

          {resources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-modern group"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="text-undp-blue" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-xs px-2 py-1 bg-undp-blue/10 text-undp-blue rounded">
                          {resource.type}
                        </span>
                        {resource.format && (
                          <span className="text-xs text-gray-500">{resource.format}</span>
                        )}
                      </div>
                      <h3 className="font-semibold text-text-dark mb-1 group-hover:text-undp-blue transition-colors">
                        {resource.title}
                      </h3>
                      {resource.category && (
                        <p className="text-xs text-gray-600 mb-3">{resource.category}</p>
                      )}
                      <div className="flex items-center space-x-3">
                        {resource.downloadUrl ? (
                          <button
                            onClick={() => handleDownload(resource)}
                            className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center"
                          >
                            <Download className="mr-1" size={14} />
                            Download Again
                          </button>
                        ) : (
                          <span className="text-sm text-gray-500">No download available</span>
                        )}
                        <span className="text-xs text-gray-500">
                          Saved {format(new Date(resource.savedDate), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="card-modern text-center py-12">
              <BookOpen className="text-gray-400 mx-auto mb-4" size={48} />
              <p className="text-text-dark mb-2">No saved resources yet</p>
              <p className="text-sm text-gray-600 mb-4">Download resources to save them here for easy access</p>
              <Link href="/learning" className="btn-primary inline-block">
                Browse Resources
              </Link>
            </div>
          )}

          <div className="mt-8 card-modern bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5">
            <div className="flex items-center space-x-3 mb-4">
              <BookOpen className="text-undp-blue" size={24} />
              <h2 className="font-header text-xl font-bold text-undp-dark-blue">
                Explore More Resources
              </h2>
            </div>
            <p className="text-text-dark mb-4">
              Browse our learning resources library for more frameworks, guides, and toolkits.
            </p>
            <Link href="/learning" className="btn-secondary inline-flex items-center">
              Visit Learning Resources
              <ExternalLink className="ml-2" size={18} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

