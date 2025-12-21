'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X, FileText, Building2, Users, BookOpen, Target, Calendar } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { portfolioItems } from '@/data/portfolio'
import { projects } from '@/data/projects'
import { events } from '@/data/events'
import { services, products } from '@/data/services'

interface SearchResult {
  id: string
  title: string
  description: string
  type: 'project' | 'product' | 'event' | 'service' | 'page'
  url: string
  icon: any
}

export default function SiteSearch() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const router = useRouter()
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setQuery('')
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }

    const searchTerm = query.toLowerCase()
    const searchResults: SearchResult[] = []

    // Search projects
    projects.forEach(project => {
      if (
        project.title.toLowerCase().includes(searchTerm) ||
        project.description.toLowerCase().includes(searchTerm) ||
        project.partner.toLowerCase().includes(searchTerm)
      ) {
        searchResults.push({
          id: project.id,
          title: project.title,
          description: project.description,
          type: 'project',
          url: `/portfolio/${project.id}`,
          icon: Building2,
        })
      }
    })

    // Search products
    portfolioItems.forEach(item => {
      if (
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.tag.toLowerCase().includes(searchTerm)
      ) {
        searchResults.push({
          id: item.id,
          title: item.name,
          description: item.description,
          type: 'product',
          url: `/portfolio/${item.id}`,
          icon: FileText,
        })
      }
    })

    // Search events
    events.forEach(event => {
      if (
        event.title.toLowerCase().includes(searchTerm) ||
        event.description.toLowerCase().includes(searchTerm)
      ) {
        searchResults.push({
          id: event.id,
          title: event.title,
          description: event.description,
          type: 'event',
          url: `/media-events`,
          icon: Calendar,
        })
      }
    })

    // Search services
    services.forEach(service => {
      if (
        service.title.toLowerCase().includes(searchTerm) ||
        service.description.toLowerCase().includes(searchTerm)
      ) {
        searchResults.push({
          id: service.id,
          title: service.title,
          description: service.description,
          type: 'service',
          url: `/services#${service.id}`,
          icon: Target,
        })
      }
    })

    // Search products/services
    products.forEach(product => {
      if (
        product.title.toLowerCase().includes(searchTerm) ||
        product.description.toLowerCase().includes(searchTerm)
      ) {
        searchResults.push({
          id: product.id,
          title: product.title,
          description: product.description,
          type: 'service',
          url: `/services#${product.id}`,
          icon: BookOpen,
        })
      }
    })

    setResults(searchResults.slice(0, 8))
  }, [query])

  const handleResultClick = (url: string) => {
    router.push(url)
    setIsOpen(false)
    setQuery('')
  }

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-md text-gray-600 hover:text-undp-blue hover:bg-undp-blue/5 transition-all duration-200 flex items-center justify-center"
        aria-label="Search"
      >
        <Search size={16} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] sm:w-96 max-w-[calc(100vw-2rem)] sm:max-w-none bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-[600px] flex flex-col"
            >
              {/* Search Input */}
              <div className="p-3 sm:p-4 border-b border-gray-200">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search website..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 sm:py-3 text-base sm:text-sm bg-gray-50 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue"
                    autoFocus
                  />
                  {query && (
                    <button
                      onClick={() => setQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-text-dark"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              </div>

              {/* Results */}
              <div className="flex-1 overflow-y-auto p-2">
                {query.length < 2 ? (
                  <div className="p-8 text-center text-gray-500">
                    <Search className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">Type at least 2 characters to search</p>
                  </div>
                ) : results.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    <FileText className="mx-auto mb-2 text-gray-400" size={32} />
                    <p className="text-sm">No results found</p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    {results.map((result) => {
                      const IconComponent = result.icon
                      return (
                        <button
                          key={result.id}
                          onClick={() => handleResultClick(result.url)}
                          className="w-full text-left p-3 rounded-lg hover:bg-undp-blue/10 transition-colors group"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-undp-blue group-hover:to-undp-dark-blue transition-all">
                              <IconComponent className="text-undp-blue group-hover:text-white transition-colors" size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-sm text-text-dark group-hover:text-undp-blue transition-colors truncate">
                                {result.title}
                              </p>
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                {result.description}
                              </p>
                              <span className="text-xs text-undp-blue mt-1 inline-block">
                                {result.type}
                              </span>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

