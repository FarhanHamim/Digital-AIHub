'use client'

import { useState } from 'react'
import Link from 'next/link'
import NewsletterSubscription from '@/components/NewsletterSubscription'
import { BookOpen, Users, Clock, Calendar, Download, Play, ArrowRight, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { courses } from '@/data/courses'
import { programs } from '@/data/programs'
import { trackDownload } from '@/lib/userActivity'

const resources = [
  {
    id: '1',
    title: 'Responsible AI Framework',
    type: 'Framework',
    format: 'PDF',
    category: 'AI',
    downloadUrl: '/demo-files/responsible-ai-framework.pdf',
    size: '3.2 MB',
  },
  {
    id: '2',
    title: 'DPI Mapping Methodology',
    type: 'Guide',
    format: 'PDF',
    category: 'Governance',
    downloadUrl: '/demo-files/dpi-mapping-methodology.pdf',
    size: '2.1 MB',
  },
  {
    id: '3',
    title: 'Digital Service Design Toolkit',
    type: 'Toolkit',
    format: 'PDF',
    category: 'Design',
    downloadUrl: '/demo-files/digital-service-design-toolkit.pdf',
    size: '4.5 MB',
  },
]

export default function Learning() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const handleDownload = (resource: typeof resources[0]) => {
    // Track the download activity
    trackDownload(resource.title, resource.id, resource.type, resource.downloadUrl)
    
    // Trigger download
    const link = document.createElement('a')
    link.href = resource.downloadUrl
    link.download = resource.title
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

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
            <span className="gradient-text">Learning & Capacity Development</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Capacity Development as a Service (CDaaS): Courses, programs, and resources to build digital innovation capabilities.
          </p>
        </motion.div>

        {/* Courses Section */}
        <section className="mb-20">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <BookOpen className="text-undp-blue" size={32} />
              <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                DAI Courses
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center">
                    <GraduationCap className="text-white" size={24} />
                  </div>
                  <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-full text-xs font-semibold">
                    {course.level}
                  </span>
                </div>
                <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                  {course.title}
                </h3>
                <p className="text-text-dark text-sm mb-4">{course.description}</p>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center space-x-2 text-sm text-text-dark">
                    <Clock size={14} />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-text-dark">
                    <Calendar size={14} />
                    <span>Starts {format(new Date(course.startDate), 'MMM d, yyyy')}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-text-dark">
                    <Users size={14} />
                    <span>{course.format}</span>
                  </div>
                </div>
                <Link
                  href={`/learning/courses/${course.id}`}
                  className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                >
                  Learn more
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Learning Programs */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Users className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Learning Programs
            </h2>
          </div>
          <p className="text-text-dark mb-8 max-w-3xl">
            Cohort-based programs, bootcamps, and masterclasses for deeper learning experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programs.map((program, index) => (
              <motion.div
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 border-undp-blue/30"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-full text-xs font-semibold">
                    {program.type}
                  </span>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                    {program.status === 'upcoming' ? 'Upcoming' : 'Ongoing'}
                  </span>
                </div>
                <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                  {program.title}
                </h3>
                <p className="text-text-dark mb-4">{program.description}</p>
                <div className="flex items-center space-x-4 text-sm text-text-dark mb-4">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>{program.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>Next: {format(new Date(program.nextCohort), 'MMM yyyy')}</span>
                  </div>
                </div>
                <Link
                  href={`/learning/programs/${program.id}`}
                  className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                >
                  Register interest
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Resources Library */}
        <section>
          <div className="flex items-center space-x-3 mb-8">
            <Download className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Resources Library
            </h2>
          </div>
          <p className="text-text-dark mb-8 max-w-3xl">
            Access slides, reading lists, recorded sessions, and downloadable resources.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Download className="text-undp-blue" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-undp-blue/10 text-undp-blue rounded">
                        {resource.type}
                      </span>
                      <span className="text-xs text-gray-500">{resource.format}</span>
                    </div>
                    <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-xs text-gray-600 mb-3">{resource.category}</p>
                    <button
                      onClick={() => handleDownload(resource)}
                      className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center group"
                    >
                      Download
                      <Download className="ml-2 group-hover:animate-bounce" size={14} />
                    </button>
                    {resource.size && (
                      <p className="text-xs text-gray-500 mt-1">{resource.size}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Registration CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <NewsletterSubscription />
        </motion.div>
      </div>
    </div>
  )
}

