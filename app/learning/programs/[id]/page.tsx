'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Calendar, Users, CheckCircle, BookOpen, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { programs, Program } from '@/data/programs'

export default function ProgramDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [program, setProgram] = useState(programs.find(p => p.id === id))

  useEffect(() => {
    if (!program) {
      router.push('/learning')
    }
  }, [program, router])

  if (!program) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Program Not Found</h1>
          <p className="text-text-dark mb-6">The program you're looking for doesn't exist.</p>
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
          <div className="card-modern mb-8 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 border-undp-blue/30">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-lg text-xs font-semibold">
                    {program.type}
                  </span>
                  <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                    program.status === 'upcoming' ? 'bg-green-100 text-green-700' :
                    program.status === 'ongoing' ? 'bg-blue-100 text-blue-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {program.status === 'upcoming' ? 'Upcoming' : program.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                  </span>
                </div>

                <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-4">
                  {program.title}
                </h1>

                <p className="text-lg text-text-dark leading-relaxed mb-6">
                  {program.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-white/50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Duration</p>
                      <p className="font-semibold text-text-dark">{program.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Next Cohort</p>
                      <p className="font-semibold text-text-dark">{format(new Date(program.nextCohort), 'MMMM d, yyyy')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Outcomes */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <CheckCircle className="mr-2" size={24} />
              Learning Outcomes
            </h2>
            <ul className="space-y-3">
              {program.learningOutcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start text-text-dark">
                  <CheckCircle className="text-undp-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Curriculum */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6 flex items-center">
              <BookOpen className="mr-2" size={24} />
              Curriculum
            </h2>
            <div className="space-y-4">
              {program.curriculum.map((session, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg border-l-4 border-undp-blue"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-semibold text-undp-blue">{session.session}</span>
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-600">{session.duration}</span>
                      </div>
                      <h3 className="font-semibold text-text-dark mb-1">{session.topic}</h3>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Schedule */}
          {program.schedule && program.schedule.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Calendar className="mr-2" size={20} />
                Schedule
              </h2>
              <ul className="space-y-2">
                {program.schedule.map((item, idx) => (
                  <li key={idx} className="flex items-start text-text-dark">
                    <span className="text-undp-blue mr-2 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Who Should Attend */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Users className="mr-2" size={24} />
              Who Should Attend
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {program.whoShouldAttend.map((audience, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-undp-blue mr-2 mt-1">•</span>
                  <span className="text-text-dark">{audience}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Application Process */}
          {program.applicationProcess && program.applicationProcess.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Application Process
              </h2>
              <ol className="space-y-3">
                {program.applicationProcess.map((step, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="font-semibold text-undp-blue mr-3 mt-1 min-w-[24px]">{idx + 1}.</span>
                    <span className="text-text-dark">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Registration */}
          <div className="card-modern bg-gradient-to-r from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                  Ready to Join?
                </h2>
                <p className="text-text-dark">
                  {program.status === 'upcoming' 
                    ? 'Express your interest to be notified when registration opens.'
                    : 'Contact us for more information about this program.'}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/request-support"
                  className="btn-primary inline-flex items-center"
                >
                  {program.status === 'upcoming' ? 'Register Interest' : 'Contact Us'}
                  <ArrowRight className="ml-2" size={18} />
                </Link>
                <Link
                  href="/learning"
                  className="btn-secondary inline-flex items-center"
                >
                  View All Programs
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

