'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Clock, Users, Target, CheckCircle, Lightbulb, TrendingUp, Calendar, FileText, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { pipelineIdeas, PipelineIdea } from '@/data/pipeline'

const stageColors: Record<string, string> = {
  submitted: 'bg-gray-200 text-gray-700',
  review: 'bg-yellow-100 text-yellow-700',
  selected: 'bg-blue-100 text-blue-700',
  pilot: 'bg-green-100 text-green-700',
  scaled: 'bg-purple-100 text-purple-700',
}

const stageLabels: Record<string, string> = {
  submitted: 'Submitted',
  review: 'Under Review',
  selected: 'Selected',
  pilot: 'Pilot Phase',
  scaled: 'Scaled',
}

export default function IdeaDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [idea, setIdea] = useState(pipelineIdeas.find(i => i.id === id))

  useEffect(() => {
    if (!idea) {
      router.push('/pipeline')
    }
  }, [idea, router])

  if (!idea) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Idea Not Found</h1>
          <p className="text-text-dark mb-6">The idea you're looking for doesn't exist.</p>
          <Link href="/pipeline" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Innovation Pipeline
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/pipeline" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Innovation Pipeline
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
                  <span className={`px-3 py-1 ${stageColors[idea.stage]} rounded-lg text-xs font-semibold`}>
                    {stageLabels[idea.stage]}
                  </span>
                  <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-lg text-xs font-semibold">
                    {idea.category}
                  </span>
                </div>

                <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-4">
                  {idea.title}
                </h1>

                <p className="text-lg text-text-dark leading-relaxed mb-6">
                  {idea.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Users className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Submitted By</p>
                      <p className="font-semibold text-text-dark">{idea.submittedBy}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Submitted Date</p>
                      <p className="font-semibold text-text-dark">{format(new Date(idea.submittedDate), 'MMM d, yyyy')}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="text-undp-blue" size={20} />
                    <div>
                      <p className="text-xs text-gray-600">Collaborators</p>
                      <p className="font-semibold text-text-dark">{idea.collaborators} people</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Problem Statement */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Target className="mr-2" size={24} />
              Problem Statement
            </h2>
            <p className="text-text-dark leading-relaxed">
              {idea.problemStatement}
            </p>
          </div>

          {/* Proposed Solution */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Lightbulb className="mr-2" size={24} />
              Proposed Solution
            </h2>
            <p className="text-text-dark leading-relaxed">
              {idea.proposedSolution}
            </p>
          </div>

          {/* Expected Impact */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <TrendingUp className="mr-2" size={24} />
              Expected Impact
            </h2>
            <ul className="space-y-3">
              {idea.expectedImpact.map((impact, idx) => (
                <li key={idx} className="flex items-start text-text-dark">
                  <CheckCircle className="text-undp-blue mr-3 mt-1 flex-shrink-0" size={20} />
                  <span>{impact}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Target Users */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Users className="mr-2" size={20} />
              Target Users
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {idea.targetUsers.map((user, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-undp-blue mr-2 mt-1">•</span>
                  <span className="text-text-dark">{user}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Requirements */}
          {idea.technicalRequirements && idea.technicalRequirements.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <FileText className="mr-2" size={20} />
                Technical Requirements
              </h2>
              <ul className="space-y-2">
                {idea.technicalRequirements.map((req, idx) => (
                  <li key={idx} className="flex items-start text-text-dark">
                    <span className="text-undp-blue mr-2 mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Timeline & Resources */}
          {(idea.timeline || idea.resourcesNeeded) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {idea.timeline && (
                <div className="card-modern">
                  <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
                    <Clock className="mr-2" size={20} />
                    Timeline
                  </h2>
                  <p className="text-text-dark">{idea.timeline}</p>
                </div>
              )}
              {idea.resourcesNeeded && idea.resourcesNeeded.length > 0 && (
                <div className="card-modern">
                  <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                    Resources Needed
                  </h2>
                  <ul className="space-y-2">
                    {idea.resourcesNeeded.map((resource, idx) => (
                      <li key={idx} className="flex items-start text-text-dark">
                        <span className="text-undp-blue mr-2 mt-1">•</span>
                        <span>{resource}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Current Progress */}
          {idea.currentProgress && (
            <div className="card-modern mb-8 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Current Progress
              </h2>
              <p className="text-text-dark leading-relaxed">
                {idea.currentProgress}
              </p>
            </div>
          )}

          {/* Next Steps */}
          {idea.nextSteps && idea.nextSteps.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Next Steps
              </h2>
              <ol className="space-y-3">
                {idea.nextSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="font-semibold text-undp-blue mr-3 mt-1 min-w-[24px]">{idx + 1}.</span>
                    <span className="text-text-dark">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Related Projects */}
          {idea.relatedProjects && idea.relatedProjects.length > 0 && (
            <div className="card-modern mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Related Projects
              </h2>
              <div className="flex flex-wrap gap-2">
                {idea.relatedProjects.map((project, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue rounded-lg text-sm"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Call to Action */}
          <div className="card-modern bg-gradient-to-r from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                  Interested in Collaborating?
                </h2>
                <p className="text-text-dark">
                  {idea.stage === 'pilot' || idea.stage === 'selected'
                    ? 'This idea is actively seeking collaborators and partners.'
                    : 'Express your interest to collaborate on this innovation idea.'}
                </p>
              </div>
              <Link
                href="/request-support"
                className="btn-primary inline-flex items-center"
              >
                Get Involved
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link href="/pipeline" className="btn-secondary inline-flex items-center">
              <ArrowLeft className="mr-2" size={18} />
              Back to Innovation Pipeline
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

