'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Code, ExternalLink, GitBranch, Calendar, Building2, Tag, Download, FileText } from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolioItems } from '@/data/portfolio'
import { projects } from '@/data/projects'
import { format } from 'date-fns'

export default function PortfolioDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  
  const portfolioItem = portfolioItems.find(item => item.id === id)
  const project = projects.find(p => p.id === id)
  
  if (!portfolioItem && !project) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Item Not Found</h1>
          <p className="text-text-dark mb-6">The portfolio item you're looking for doesn't exist.</p>
          <Link href="/portfolio" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  const isProject = !!project

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/portfolio" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Portfolio
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="card-modern mb-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue rounded-lg text-xs font-semibold">
                    {isProject ? 'Project' : portfolioItem?.tag}
                  </span>
                  {isProject ? (
                    <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      project.status === 'Ongoing' ? 'bg-green-100 text-green-700' :
                      project.status === 'Completed' ? 'bg-gray-100 text-gray-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {project.status}
                    </span>
                  ) : (
                    <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      portfolioItem?.status === 'Production' ? 'bg-green-100 text-green-700' :
                      portfolioItem?.status === 'Scaling' ? 'bg-blue-100 text-blue-700' :
                      portfolioItem?.status === 'Prototype' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {portfolioItem?.status}
                    </span>
                  )}
                </div>
                <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-4">
                  {isProject ? project.title : portfolioItem?.name}
                </h1>
                {isProject && (
                  <div className="flex items-center space-x-2 text-text-dark mb-4">
                    <Building2 size={16} />
                    <span className="font-semibold">{project.partner}</span>
                  </div>
                )}
                <p className="text-lg text-text-dark leading-relaxed">
                  {isProject ? project.description : portfolioItem?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Project Details */}
          {isProject && project.details && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <FileText className="mr-2" size={24} />
                Key Activities
              </h2>
              <ul className="space-y-3">
                {project.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start text-text-dark">
                    <span className="text-undp-blue mr-3 mt-1">•</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies */}
          {portfolioItem?.technologies && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Code className="mr-2" size={24} />
                Technologies
              </h2>
              <div className="flex flex-wrap gap-3">
                {portfolioItem.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue rounded-lg text-sm font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          {isProject && (project.startDate || project.endDate) && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Calendar className="mr-2" size={24} />
                Timeline
              </h2>
              <div className="space-y-2 text-text-dark">
                {project.startDate && (
                  <p>
                    <span className="font-semibold">Start Date:</span>{' '}
                    {format(new Date(project.startDate), 'MMMM d, yyyy')}
                  </p>
                )}
                {project.endDate && (
                  <p>
                    <span className="font-semibold">End Date:</span>{' '}
                    {format(new Date(project.endDate), 'MMMM d, yyyy')}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Links */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
              Resources
            </h2>
            <div className="flex flex-wrap gap-4">
              {portfolioItem?.githubUrl && (
                <a
                  href={portfolioItem.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center"
                >
                  <GitBranch className="mr-2" size={18} />
                  View Code
                </a>
              )}
              {portfolioItem?.demoUrl && (
                <a
                  href={portfolioItem.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center"
                >
                  <ExternalLink className="mr-2" size={18} />
                  View Demo
                </a>
              )}
              <Link href="/request-support" className="btn-primary inline-flex items-center">
                Request Similar Support
                <ExternalLink className="ml-2" size={18} />
              </Link>
            </div>
          </div>

          {/* Downloadable Briefs */}
          <div className="card-modern">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <FileText className="mr-2" size={24} />
              Project Documentation
            </h2>
            <div className="space-y-3">
              <a
                href="/demo-files/project-brief-sample.pdf"
                download
                className="flex items-center justify-between p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="text-undp-blue" size={20} />
                  <div>
                    <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">
                      Project Brief - {isProject ? project.title : portfolioItem?.name}
                    </p>
                    <p className="text-xs text-gray-600">PDF • 2.4 MB</p>
                  </div>
                </div>
                <Download className="text-undp-blue group-hover:scale-110 transition-transform" size={18} />
              </a>
              {isProject && (
                <a
                  href="/demo-files/case-study-sample.pdf"
                  download
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <FileText className="text-undp-blue" size={20} />
                    <div>
                      <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">
                        Case Study - {project.title}
                      </p>
                      <p className="text-xs text-gray-600">PDF • 1.8 MB</p>
                    </div>
                  </div>
                  <Download className="text-undp-blue group-hover:scale-110 transition-transform" size={18} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

