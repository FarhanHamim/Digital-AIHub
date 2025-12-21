'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Users, GraduationCap, CheckCircle, BookOpen, Award, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { courses, Course } from '@/data/courses'

export default function CourseDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [course, setCourse] = useState(courses.find(c => c.id === id))

  useEffect(() => {
    if (!course) {
      router.push('/learning')
    }
  }, [course, router])

  if (!course) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Course Not Found</h1>
          <p className="text-text-dark mb-6">The course you're looking for doesn't exist.</p>
          <Link href="/learning" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Learning
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/learning" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Learning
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
                  <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-lg text-xs font-semibold">
                    {course.category}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                    course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {course.level}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    course.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                    course.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {course.status === 'upcoming' ? 'Upcoming' : course.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                  </span>
                </div>

                <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-4">
                  {course.title}
                </h1>

                <p className="text-lg text-text-dark leading-relaxed mb-6">
                  {course.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Duration</p>
                      <p className="font-semibold text-text-dark">{course.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Start Date</p>
                      <p className="font-semibold text-text-dark">{format(new Date(course.startDate), 'MMM d, yyyy')}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Format</p>
                      <p className="font-semibold text-text-dark">{course.format}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Objectives */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <BookOpen className="mr-2" size={24} />
              Learning Objectives
            </h2>
            <ul className="space-y-3">
              {course.learningObjectives.map((objective, idx) => (
                <li key={idx} className="flex items-start text-text-dark">
                  <CheckCircle className="text-undp-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Course Modules */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              Course Modules
            </h2>
            <div className="space-y-4">
              {course.modules.map((module, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg border-l-4 border-undp-blue"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-text-dark mb-1">
                        Module {idx + 1}: {module.title}
                      </h3>
                      <p className="text-sm text-gray-600">{module.description}</p>
                    </div>
                    <span className="text-xs font-semibold text-undp-blue bg-undp-blue/10 px-2 py-1 rounded">
                      {module.duration}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Who Should Attend */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Users className="mr-2" size={24} />
              Who Should Attend
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {course.whoShouldAttend.map((audience, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-undp-blue mr-2 mt-1">•</span>
                  <span className="text-text-dark">{audience}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          {course.prerequisites && course.prerequisites.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Prerequisites
              </h2>
              <ul className="space-y-2">
                {course.prerequisites.map((prereq, idx) => (
                  <li key={idx} className="flex items-start text-text-dark">
                    <span className="text-undp-blue mr-2 mt-1">•</span>
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Certificate & Registration */}
          <div className="card-modern bg-gradient-to-r from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                {course.certificate && (
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="text-undp-blue" size={24} />
                    <span className="font-semibold text-text-dark">Certificate of Completion</span>
                  </div>
                )}
                {course.instructor && (
                  <p className="text-sm text-gray-600">
                    Instructed by: <span className="font-semibold">{course.instructor}</span>
                  </p>
                )}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                {course.status === 'upcoming' && (
                  <Link
                    href="/request-support"
                    className="btn-primary inline-flex items-center"
                  >
                    Register Interest
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                )}
                <Link
                  href="/learning"
                  className="btn-secondary inline-flex items-center"
                >
                  View All Courses
                </Link>
              </div>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link href="/learning" className="btn-secondary inline-flex items-center">
              <ArrowLeft className="mr-2" size={18} />
              Back to Learning
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

