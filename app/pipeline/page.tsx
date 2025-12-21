'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Lightbulb, Send, CheckCircle, Clock, Users, Target, ArrowRight, Filter } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { pipelineIdeas } from '@/data/pipeline'

const publishedIdeas = pipelineIdeas.map(idea => ({
  id: idea.id,
  title: idea.title,
  description: idea.description,
  stage: idea.stage,
  submittedBy: idea.submittedBy,
  submittedDate: idea.submittedDate,
  category: idea.category,
  collaborators: idea.collaborators,
}))

const stages = [
  { value: 'submitted', label: 'Submitted', color: 'bg-gray-200 text-gray-700' },
  { value: 'review', label: 'Under Review', color: 'bg-yellow-100 text-yellow-700' },
  { value: 'selected', label: 'Selected', color: 'bg-blue-100 text-blue-700' },
  { value: 'pilot', label: 'Pilot Phase', color: 'bg-green-100 text-green-700' },
  { value: 'scaled', label: 'Scaled', color: 'bg-purple-100 text-purple-700' },
]

export default function InnovationPipeline() {
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    contactEmail: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [selectedStage, setSelectedStage] = useState<string>('all')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    setTimeout(() => {
      setShowForm(false)
      setSubmitted(false)
      setFormData({ title: '', description: '', category: '', contactEmail: '' })
    }, 3000)
  }

  const filteredIdeas = selectedStage === 'all'
    ? publishedIdeas
    : publishedIdeas.filter(idea => idea.stage === selectedStage)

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
            <span className="gradient-text">Innovation Pipeline</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Submit ideas, track the innovation lifecycle, and collaborate on selected initiatives.
          </p>
        </motion.div>

        {/* Submit Idea Section */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30"
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center">
                <Lightbulb className="text-white" size={32} />
              </div>
              <div>
                <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                  Have an Innovation Idea?
                </h2>
                <p className="text-text-dark">
                  Submit your idea for digital innovation. Selected ideas will enter our pipeline for review and potential collaboration.
                </p>
              </div>
            </div>

            {!showForm ? (
              <button
                onClick={() => setShowForm(true)}
                className="btn-primary inline-flex items-center"
              >
                <Send className="mr-2" size={20} />
                Submit an Idea
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-6"
              >
                {submitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="text-green-600 mx-auto mb-4" size={48} />
                    <h3 className="font-header text-xl font-semibold text-undp-dark-blue mb-2">
                      Idea Submitted Successfully!
                    </h3>
                    <p className="text-text-dark">
                      Your idea has been received and will be reviewed by our team.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="title" className="block text-sm font-medium text-text-dark mb-2">
                        Idea Title <span className="text-undp-red">*</span>
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue"
                        placeholder="Brief, descriptive title"
                      />
                    </div>
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-text-dark mb-2">
                        Category
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue"
                      >
                        <option value="">Select category</option>
                        <option value="AI & Automation">AI & Automation</option>
                        <option value="Digital Infrastructure">Digital Infrastructure</option>
                        <option value="Data & Analytics">Data & Analytics</option>
                        <option value="Service Design">Service Design</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-text-dark mb-2">
                        Description <span className="text-undp-red">*</span>
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        required
                        rows={6}
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue resize-none"
                        placeholder="Describe your idea, its potential impact, and how it addresses a specific challenge..."
                      />
                    </div>
                    <div>
                      <label htmlFor="contactEmail" className="block text-sm font-medium text-text-dark mb-2">
                        Contact Email <span className="text-undp-red">*</span>
                      </label>
                      <input
                        type="email"
                        id="contactEmail"
                        name="contactEmail"
                        required
                        value={formData.contactEmail}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue"
                        placeholder="your.email@undp.org"
                      />
                    </div>
                    <div className="flex space-x-4">
                      <button type="submit" className="btn-primary">
                        Submit Idea
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </motion.div>
        </section>

        {/* Selection & Review Process */}
        <section className="mb-20">
          <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8 text-center">
            Selection & Review Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.value}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`w-12 h-12 ${stage.color} rounded-full flex items-center justify-center mx-auto mb-3 font-bold`}>
                  {index + 1}
                </div>
                <h3 className="font-semibold text-text-dark mb-1">{stage.label}</h3>
                {index < stages.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-full w-full h-0.5 bg-gray-200 -z-10" />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Published Ideas */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
              Published Ideas
            </h2>
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-text-dark" />
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="px-4 py-2 bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue"
              >
                <option value="all">All Stages</option>
                {stages.map(stage => (
                  <option key={stage.value} value={stage.value}>{stage.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea, index) => {
              const stageInfo = stages.find(s => s.value === idea.stage)
              return (
                <motion.div
                  key={idea.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className={`px-3 py-1 ${stageInfo?.color || 'bg-gray-200'} rounded-full text-xs font-semibold`}>
                      {stageInfo?.label || idea.stage}
                    </span>
                    <span className="text-xs text-gray-500">{idea.category}</span>
                  </div>
                  <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                    {idea.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-4">{idea.description}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Users size={12} />
                      <span>{idea.collaborators} collaborators</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{format(new Date(idea.submittedDate), 'MMM yyyy')}</span>
                    </div>
                  </div>
                  <Link
                    href={`/pipeline/${idea.id}`}
                    className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                  >
                    View details
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}

