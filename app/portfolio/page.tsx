'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { portfolioItems, PortfolioItem } from '@/data/portfolio'
import { projects, Project } from '@/data/projects'
import { Search, Code, ExternalLink, GitBranch, Filter, Download, Calendar, Building2, Tag } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const statusColors: Record<string, string> = {
  Prototype: 'bg-yellow-100 text-yellow-800',
  Scaling: 'bg-blue-100 text-blue-800',
  Production: 'bg-green-100 text-green-800',
  Research: 'bg-purple-100 text-purple-800',
  Ongoing: 'bg-green-100 text-green-800',
  Completed: 'bg-gray-100 text-gray-800',
  Planning: 'bg-yellow-100 text-yellow-800',
}

type PortfolioView = 'all' | 'products' | 'projects'

export default function Portfolio() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('All')
  const [selectedView, setSelectedView] = useState<PortfolioView>('all')
  const [selectedSector, setSelectedSector] = useState<string>('All')

  const statuses = ['All', 'Prototype', 'Scaling', 'Production', 'Research', 'Ongoing', 'Completed', 'Planning'] as const
  const sectors = ['All', 'Government', 'Health', 'Local Government', 'Environment', 'Innovation', 'Digital Infrastructure'] as const

  const filteredPortfolioItems = useMemo(() => {
    return portfolioItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tag.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus
      const matchesView = selectedView === 'all' || selectedView === 'products'
      return matchesSearch && matchesStatus && matchesView
    })
  }, [searchQuery, selectedStatus, selectedView])

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.partner.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus
      const matchesSector = selectedSector === 'All' || 
        project.partner.toLowerCase().includes(selectedSector.toLowerCase())
      const matchesView = selectedView === 'all' || selectedView === 'projects'
      return matchesSearch && matchesStatus && matchesSector && matchesView
    })
  }, [searchQuery, selectedStatus, selectedSector, selectedView])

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
            <span className="gradient-text">Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Explore our project portfolio and reusable technical assets from digital innovation initiatives
          </p>
        </motion.div>

        {/* View Toggle */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-8 px-4">
          {(['all', 'products', 'projects'] as PortfolioView[]).map((view) => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={`px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl text-xs sm:text-sm font-semibold transition-all min-h-[44px] touch-manipulation ${
                selectedView === view
                  ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                  : 'bg-white text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200'
              }`}
            >
              <span className="hidden sm:inline">{view === 'all' ? 'All' : view === 'products' ? 'Products & Tools' : 'Projects & Assignments'}</span>
              <span className="sm:hidden">{view === 'all' ? 'All' : view === 'products' ? 'Products' : 'Projects'}</span>
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto px-4">
            <Search className="absolute left-6 sm:left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search portfolio items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-lg transition-all"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 px-4">
            <div className="flex items-center space-x-2 w-full sm:w-auto justify-center sm:justify-start">
              <Filter size={18} className="text-text-dark" />
              <span className="text-xs sm:text-sm font-semibold text-text-dark">Filters:</span>
            </div>
            
            {/* Status Filters */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {statuses.map((status) => (
                <motion.button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-3 py-2 sm:px-4 rounded-lg text-xs font-semibold transition-all min-h-[36px] touch-manipulation ${
                    selectedStatus === status
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                      : 'bg-white text-text-dark hover:bg-undp-blue/10 border border-gray-200'
                  }`}
                >
                  {status}
                </motion.button>
              ))}
            </div>

            {/* Sector Filters (for projects) */}
            {selectedView === 'all' || selectedView === 'projects' ? (
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {sectors.map((sector) => (
                  <motion.button
                    key={sector}
                    onClick={() => setSelectedSector(sector)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-3 py-2 sm:px-4 rounded-lg text-xs font-semibold transition-all min-h-[36px] touch-manipulation ${
                      selectedSector === sector
                        ? 'bg-gradient-to-r from-undp-dark-blue to-undp-blue text-white shadow-lg'
                        : 'bg-white text-text-dark hover:bg-undp-blue/10 border border-gray-200'
                    }`}
                  >
                    {sector}
                  </motion.button>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center text-text-dark">
          <span className="text-sm">
            Showing {filteredPortfolioItems.length + filteredProjects.length} items
            {selectedView === 'products' && ` (${filteredPortfolioItems.length} products)`}
            {selectedView === 'projects' && ` (${filteredProjects.length} projects)`}
          </span>
        </div>

        {/* Products & Tools Section */}
        {(selectedView === 'all' || selectedView === 'products') && filteredPortfolioItems.length > 0 && (
          <section className="mb-12">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6 flex items-center">
              <Code className="mr-2" size={24} />
              Products & Tools
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPortfolioItems.map((item, index) => (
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
                        target="_blank"
                        rel="noopener noreferrer"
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
                        target="_blank"
                        rel="noopener noreferrer"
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
          </section>
        )}

        {/* Projects & Assignments Section */}
        {(selectedView === 'all' || selectedView === 'projects') && filteredProjects.length > 0 && (
          <section>
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6 flex items-center">
              <Building2 className="mr-2" size={24} />
              Projects & Assignments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="card-glass flex flex-col group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-xs font-bold text-undp-blue bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 px-3 py-1.5 rounded-lg">
                      {project.partner}
                    </span>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-lg ${statusColors[project.status]}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-text-dark mb-4 flex-grow leading-relaxed">
                    {project.description}
                  </p>

                  {project.details && project.details.length > 0 && (
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-text-dark mb-2">Key Activities:</p>
                      <ul className="space-y-1">
                        {project.details.slice(0, 3).map((detail, idx) => (
                          <li key={idx} className="text-xs text-text-dark flex items-start">
                            <span className="text-undp-blue mr-2">•</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.startDate && (
                    <div className="flex items-center space-x-2 text-xs text-gray-600 mb-4">
                      <Calendar size={12} />
                      <span>
                        Started {format(new Date(project.startDate), 'MMM yyyy')}
                        {project.endDate && ` - ${format(new Date(project.endDate), 'MMM yyyy')}`}
                      </span>
                    </div>
                  )}

                  <Link
                    href={`/portfolio/${project.id}`}
                    className="mt-auto pt-4 border-t border-gray-200 flex items-center text-sm text-undp-blue hover:text-undp-dark-blue font-semibold group-hover:gap-2 transition-all"
                  >
                    View details
                    <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* No Results */}
        {filteredPortfolioItems.length === 0 && filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-text-dark text-lg">No items found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}
