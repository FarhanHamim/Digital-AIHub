'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Send, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const requestCategories = [
  'Technical Guidance / Advisory',
  'Capacity Building / Training',
  'DPI Mapping Assistance',
  'Solution Design & Prototyping',
  'QA & Deliverables Review',
  'Proposal / Grant Submission Support',
]

export default function RequestSupport() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    projectName: '',
    email: '',
    category: '',
    description: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Check if user is logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
      return
    }

    // Pre-fill form with user data if available
    const storedUserData = localStorage.getItem('userData')
    if (storedUserData) {
      try {
        const parsed = JSON.parse(storedUserData)
        setFormData(prev => ({
          ...prev,
          name: parsed.name || '',
          email: parsed.email || '',
        }))
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)
    
    // Reset form after showing success message
    setTimeout(() => {
      setFormData({
        name: '',
        projectName: '',
        email: '',
        category: '',
        description: '',
      })
      setSubmitted(false)
    }, 3000)
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Request Support</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Submit a request for Hub support. Our team will review your proposal and get back to you.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-modern"
        >
          {submitted ? (
            <div className="text-center py-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="flex justify-center mb-4"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="text-green-600" size={32} />
                </div>
              </motion.div>
              <h3 className="font-header text-2xl font-semibold text-undp-dark-blue mb-2">
                Request Submitted Successfully!
              </h3>
              <p className="text-text-dark">
                We've received your request and will review it shortly. You'll receive a confirmation email soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-dark mb-2">
                  Your Name <span className="text-undp-red">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                  placeholder="Enter your full name"
                />
              </div>

              {/* Project Name */}
              <div>
                <label htmlFor="projectName" className="block text-sm font-medium text-text-dark mb-2">
                  Project Name <span className="text-undp-red">*</span>
                </label>
                <input
                  type="text"
                  id="projectName"
                  name="projectName"
                  required
                  value={formData.projectName}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                  placeholder="Enter project or program name"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-dark mb-2">
                  Email Address <span className="text-undp-red">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                  placeholder="your.email@undp.org"
                />
              </div>

              {/* Request Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-text-dark mb-2">
                  Request Category <span className="text-undp-red">*</span>
                </label>
                <select
                  id="category"
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                >
                  <option value="">Select a category</option>
                  {requestCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-text-dark mb-2">
                  Description of Needs <span className="text-undp-red">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  required
                  rows={6}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all resize-none"
                  placeholder="Please provide a detailed description of your needs, objectives, timeline, and any specific requirements..."
                />
                <p className="mt-2 text-sm text-text-dark">
                  Include details about your project objectives, timeline, technical requirements, and expected outcomes.
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Submit Proposal</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 card-glass bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30"
        >
          <h3 className="font-header text-lg font-semibold text-undp-dark-blue mb-2">
            What to Expect
          </h3>
          <ul className="space-y-2 text-sm text-text-dark">
            <li className="flex items-start space-x-2">
              <span className="text-undp-blue mt-1">•</span>
              <span>You'll receive a confirmation email within 24 hours</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-undp-blue mt-1">•</span>
              <span>Our team will review your request and may schedule a follow-up discussion</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-undp-blue mt-1">•</span>
              <span>Response time typically ranges from 3-5 business days</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-undp-blue mt-1">•</span>
              <span>For urgent requests, please contact us directly at info.bd@undp.org</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}

