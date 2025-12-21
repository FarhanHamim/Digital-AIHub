'use client'

import Link from 'next/link'
import { ArrowLeft, Download, FileText, BookOpen, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

const resources = [
  {
    id: '1',
    title: 'Responsible AI Framework',
    type: 'Framework',
    format: 'PDF',
    category: 'AI',
    downloadUrl: '/demo-files/responsible-ai-framework.pdf',
    downloadedDate: '2024-12-10',
  },
  {
    id: '2',
    title: 'DPI Mapping Methodology',
    type: 'Guide',
    format: 'PDF',
    category: 'Governance',
    downloadUrl: '/demo-files/dpi-mapping-methodology.pdf',
    downloadedDate: '2024-12-08',
  },
  {
    id: '3',
    title: 'Digital Service Design Toolkit',
    type: 'Toolkit',
    format: 'PDF',
    category: 'Design',
    downloadUrl: '/demo-files/digital-service-design-toolkit.pdf',
    downloadedDate: '2024-12-05',
  },
  {
    id: '4',
    title: 'DAI Overview Brochure',
    type: 'Brochure',
    format: 'PDF',
    category: 'General',
    downloadUrl: '/demo-files/dai-overview-brochure.pdf',
    downloadedDate: '2024-12-01',
  },
]

export default function Resources() {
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
                      <span className="text-xs text-gray-500">{resource.format}</span>
                    </div>
                    <h3 className="font-semibold text-text-dark mb-1 group-hover:text-undp-blue transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-3">{resource.category}</p>
                    <div className="flex items-center space-x-3">
                      <a
                        href={resource.downloadUrl}
                        download
                        className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center"
                      >
                        <Download className="mr-1" size={14} />
                        Download Again
                      </a>
                      <span className="text-xs text-gray-500">
                        Downloaded {new Date(resource.downloadedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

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

