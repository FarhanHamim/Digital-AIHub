'use client'

import { useState, useMemo } from 'react'
import { portfolioItems, PortfolioItem } from '@/data/portfolio'
import { Search, Code, ExternalLink, GitBranch } from 'lucide-react'
import { motion } from 'framer-motion'

const statusColors: Record<string, string> = {
  Prototype: 'bg-yellow-100 text-yellow-800',
  Scaling: 'bg-blue-100 text-blue-800',
  Production: 'bg-green-100 text-green-800',
  Research: 'bg-purple-100 text-purple-800',
}

export default function Portfolio() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('All')

  const statuses = ['All', 'Prototype', 'Scaling', 'Production', 'Research'] as const

  const filteredItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tag.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus
      return matchesSearch && matchesStatus
    })
  }, [searchQuery, selectedStatus])

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Portfolio Repository</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            A repository for reusable code, assets, and technical outputs from our digital initiatives
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              placeholder="Search portfolio items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-lg transition-all text-lg"
            />
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {statuses.map((status) => (
              <motion.button
                key={status}
                onClick={() => setSelectedStatus(status)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedStatus === status
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                    : 'bg-white/90 backdrop-blur-sm text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200 hover:border-undp-blue/30 shadow-md'
                }`}
              >
                {status}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center text-text-dark">
          <span className="text-sm">
            Showing {filteredItems.length} of {portfolioItems.length} items
          </span>
        </div>

        {/* Portfolio Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                className="card-glass flex flex-col group"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-bold text-undp-blue bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 px-3 py-1.5 rounded-lg">
                    {item.tag}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${statusColors[item.status]}`}>
                    {item.status}
                  </span>
                </div>

                <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                  {item.name}
                </h3>
                <p className="text-sm text-text-dark mb-6 flex-grow leading-relaxed">
                  {item.description}
                </p>

                {item.technologies && item.technologies.length > 0 && (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {item.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold bg-gray-100 text-text-dark px-3 py-1.5 rounded-lg"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex space-x-4 pt-4 border-t border-gray-200">
                  {item.githubUrl && (
                    <motion.a
                      href={item.githubUrl}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-semibold group/link"
                    >
                      <GitBranch size={16} className="group-hover/link:rotate-12 transition-transform" />
                      <span>Code</span>
                    </motion.a>
                  )}
                  {item.demoUrl && (
                    <motion.a
                      href={item.demoUrl}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-semibold group/link"
                    >
                      <ExternalLink size={16} className="group-hover/link:scale-110 transition-transform" />
                      <span>Demo</span>
                    </motion.a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-dark text-lg">No portfolio items found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

