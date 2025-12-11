'use client'

import { useState, useMemo } from 'react'
import { knowledgeItems, KnowledgeItem } from '@/data/knowledge'
import { Search, Download, Eye, FileText, BookOpen, Layers, FileCheck, Wrench } from 'lucide-react'
import { motion } from 'framer-motion'

const typeIcons: Record<string, any> = {
  PDF: FileText,
  Guide: BookOpen,
  Framework: Layers,
  Report: FileCheck,
  Tool: Wrench,
  Guidelines: BookOpen,
}

const categories = ['All', 'AI Tools', 'Frameworks', 'Guidelines', 'Reports'] as const

export default function Knowledge() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredItems = useMemo(() => {
    return knowledgeItems.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, selectedCategory])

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
            <span className="gradient-text">Knowledge Hub & Tools</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Access frameworks, guidelines, tools, and reports to support your digital innovation journey
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 sm:pl-16 pr-4 sm:pr-6 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-lg transition-all text-base sm:text-lg"
            />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 px-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                    : 'bg-white/90 backdrop-blur-sm text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200 hover:border-undp-blue/30 shadow-md'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center text-text-dark">
          <span className="text-sm">
            Showing {filteredItems.length} of {knowledgeItems.length} resources
          </span>
        </div>

        {/* Resource Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredItems.map((item, index) => {
              const IconComponent = typeIcons[item.type] || FileText
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="card-glass flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-lg flex items-center justify-center group-hover:from-undp-blue/30 group-hover:to-undp-dark-blue/30 transition-all">
                        <IconComponent className="text-undp-blue" size={20} />
                      </div>
                      <span className="text-xs font-bold text-undp-blue bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 px-3 py-1.5 rounded-lg">
                        {item.type}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-text-dark bg-gray-100 px-3 py-1.5 rounded-lg">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-dark mb-6 flex-grow leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex space-x-4 pt-4 border-t border-gray-200">
                    {item.downloadUrl && (
                      <motion.a
                        href={item.downloadUrl}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-semibold group/link"
                      >
                        <Download size={16} className="group-hover/link:animate-bounce" />
                        <span>Download</span>
                      </motion.a>
                    )}
                    {item.viewUrl && (
                      <motion.a
                        href={item.viewUrl}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-semibold group/link"
                      >
                        <Eye size={16} className="group-hover/link:scale-110 transition-transform" />
                        <span>View</span>
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-text-dark text-xl">No resources found matching your criteria.</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

