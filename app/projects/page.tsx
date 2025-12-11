'use client'

import { useState, useMemo } from 'react'
import { projects, Project } from '@/data/projects'
import { Search, Calendar, Building2, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const statusConfig: Record<string, { icon: any; color: string; bgColor: string }> = {
  Ongoing: {
    icon: Clock,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100',
  },
  Completed: {
    icon: CheckCircle,
    color: 'text-green-600',
    bgColor: 'bg-green-100',
  },
  Planning: {
    icon: AlertCircle,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-100',
  },
}

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('All')

  const statuses = ['All', 'Ongoing', 'Completed', 'Planning'] as const

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.partner.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus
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
            <span className="gradient-text">Existing Project Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Showcasing ongoing collaborations with departments and governments
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              placeholder="Search projects..."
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
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => {
              const statusInfo = statusConfig[project.status]
              const StatusIcon = statusInfo.icon
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="card-modern group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-header text-2xl font-semibold text-undp-dark-blue mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-2 text-sm text-text-dark mb-3">
                        <Building2 size={16} />
                        <span>{project.partner}</span>
                      </div>
                    </div>
                    <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${statusInfo.bgColor}`}>
                      <StatusIcon className={statusInfo.color} size={16} />
                      <span className={`text-xs font-semibold ${statusInfo.color}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-text-dark mb-4 leading-relaxed">{project.description}</p>

                  {project.startDate && (
                    <div className="flex items-center space-x-2 text-sm text-text-dark mb-4">
                      <Calendar size={16} />
                      <span>
                        {format(new Date(project.startDate), 'MMM yyyy')}
                        {project.endDate && ` - ${format(new Date(project.endDate), 'MMM yyyy')}`}
                      </span>
                    </div>
                  )}

                  <div className="border-t border-gray-100 pt-4">
                    <h4 className="font-semibold text-undp-dark-blue mb-2 text-sm">Key Activities:</h4>
                    <ul className="space-y-1">
                      {project.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm text-text-dark">
                          <span className="text-undp-blue mt-1">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-dark text-lg">No projects found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

