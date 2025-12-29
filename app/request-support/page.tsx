'use client'

import { useState } from 'react'
import { Send, CheckCircle, Upload, FileText, Clock, Users, Target } from 'lucide-react'
import { motion } from 'framer-motion'
import { trackSupportRequest } from '@/lib/userActivity'
import { saveSupportRequest } from '@/lib/adminUtils'

const clientTypes = [
  { value: 'undp-management', label: 'UNDP Management' },
  { value: 'undp-project', label: 'UNDP Project' },
  { value: 'government', label: 'Government Client' },
  { value: 'partner', label: 'Development Partner / iNGO' },
  { value: 'industry', label: 'AI Industry' },
  { value: 'academia', label: 'Academia' },
]

const urgencyLevels = [
  { value: 'low', label: 'Low (2-4 weeks)' },
  { value: 'medium', label: 'Medium (1-2 weeks)' },
  { value: 'high', label: 'High (3-5 days)' },
  { value: 'urgent', label: 'Urgent (1-2 days)' },
]

const servicePurposes = [
  'Advisory & Strategy',
  'Service/System Design',
  'Data Governance & DPI Guidance',
  'AI Pilot / PoC / Sandbox',
  'Capacity Development',
  'Monitoring & Assessment',
  'Other',
]

export default function RequestSupport() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    clientType: '',
    name: '',
    organization: '',
    email: '',
    phone: '',
    purpose: '',
    urgency: '',
    scope: '',
    expectedOutputs: '',
    timeline: '',
    description: '',
    uploadFile: null as File | null,
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [referenceNumber, setReferenceNumber] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        uploadFile: e.target.files[0],
      })
    }
  }

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generate reference number
    const refNum = `DAI-${Date.now().toString().slice(-8)}`
    setReferenceNumber(refNum)

    // Save support request for admin review
    saveSupportRequest({
      referenceNumber: refNum,
      clientType: formData.clientType,
      name: formData.name,
      organization: formData.organization,
      email: formData.email,
      phone: formData.phone,
      purpose: formData.purpose,
      urgency: formData.urgency,
      scope: formData.scope,
      expectedOutputs: formData.expectedOutputs,
      timeline: formData.timeline,
      description: formData.description,
      uploadFileName: formData.uploadFile?.name,
    })

    // Track support request activity
    const requestTitle = formData.purpose || formData.scope || 'Support Request'
    trackSupportRequest(requestTitle, refNum)

    setIsSubmitting(false)
    setSubmitted(true)
  }

  const totalSteps = 4

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Request Support</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Submit a service request for DAI support. Our team will review your proposal and get back to you.
          </p>
        </motion.div>

        {/* Progress Steps */}
        {!submitted && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        currentStep >= step
                          ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                          : 'bg-gray-200 text-gray-500'
                      }`}
                    >
                      {step}
                    </div>
                    <div className="mt-2 text-xs text-center text-text-dark hidden sm:block">
                      {step === 1 && 'Client Info'}
                      {step === 2 && 'Purpose'}
                      {step === 3 && 'Scope'}
                      {step === 4 && 'Review'}
                    </div>
                  </div>
                  {step < totalSteps && (
                    <div
                      className={`h-1 flex-1 mx-2 transition-all ${
                        currentStep > step ? 'bg-undp-blue' : 'bg-gray-200'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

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
              <p className="text-text-dark mb-4">
                Your request has been received and assigned a reference number.
              </p>
              <div className="bg-gradient-to-r from-undp-blue/10 to-undp-dark-blue/10 rounded-xl p-4 mb-6 inline-block">
                <p className="text-sm text-text-dark mb-1">Reference Number</p>
                <p className="font-header text-xl font-bold text-undp-blue">{referenceNumber}</p>
              </div>
              <p className="text-text-dark text-sm">
                You'll receive a confirmation email shortly. Our team will review your request and respond within 3-5 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Step 1: Client Type & Contact Info */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="clientType" className="block text-sm font-medium text-text-dark mb-2">
                      Client Type <span className="text-undp-red">*</span>
                    </label>
                    <select
                      id="clientType"
                      name="clientType"
                      required
                      value={formData.clientType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                    >
                      <option value="">Select client type</option>
                      {clientTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label htmlFor="organization" className="block text-sm font-medium text-text-dark mb-2">
                        Organization/Project <span className="text-undp-red">*</span>
                      </label>
                      <input
                        type="text"
                        id="organization"
                        name="organization"
                        required
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                        placeholder="Organization or project name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                        className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                        placeholder="your.email@undp.org"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-text-dark mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                        placeholder="+880 XXXX XXXXXX"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.clientType || !formData.name || !formData.organization || !formData.email}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next: Purpose
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Purpose & Urgency */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="purpose" className="block text-sm font-medium text-text-dark mb-2">
                      Service Purpose <span className="text-undp-red">*</span>
                    </label>
                    <select
                      id="purpose"
                      name="purpose"
                      required
                      value={formData.purpose}
                      onChange={handleChange}
                      className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                    >
                      <option value="">Select service purpose</option>
                      {servicePurposes.map((purpose) => (
                        <option key={purpose} value={purpose}>
                          {purpose}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="urgency" className="block text-sm font-medium text-text-dark mb-2">
                      Urgency Level <span className="text-undp-red">*</span>
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      required
                      value={formData.urgency}
                      onChange={handleChange}
                      className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                    >
                      <option value="">Select urgency level</option>
                      {urgencyLevels.map((level) => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>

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
                      placeholder="Please provide a detailed description of your needs, objectives, and any specific requirements..."
                    />
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn-secondary"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.purpose || !formData.urgency || !formData.description}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next: Scope
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Scope & Expected Outputs */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label htmlFor="scope" className="block text-sm font-medium text-text-dark mb-2">
                      Project Scope <span className="text-undp-red">*</span>
                    </label>
                    <textarea
                      id="scope"
                      name="scope"
                      required
                      rows={4}
                      value={formData.scope}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all resize-none"
                      placeholder="Describe the scope of work, deliverables, and key activities..."
                    />
                  </div>

                  <div>
                    <label htmlFor="expectedOutputs" className="block text-sm font-medium text-text-dark mb-2">
                      Expected Outputs <span className="text-undp-red">*</span>
                    </label>
                    <textarea
                      id="expectedOutputs"
                      name="expectedOutputs"
                      required
                      rows={4}
                      value={formData.expectedOutputs}
                      onChange={handleChange}
                      className="w-full px-5 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all resize-none"
                      placeholder="List the expected outputs, deliverables, or outcomes..."
                    />
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-sm font-medium text-text-dark mb-2">
                      Expected Timeline
                    </label>
                    <input
                      type="text"
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 sm:px-5 sm:py-4 text-base sm:text-sm bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all"
                      placeholder="e.g., 3 months, Q1 2024, etc."
                    />
                  </div>

                  <div>
                    <label htmlFor="uploadFile" className="block text-sm font-medium text-text-dark mb-2">
                      Upload Documents (Optional)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-undp-blue transition-colors">
                      <input
                        type="file"
                        id="uploadFile"
                        name="uploadFile"
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt"
                      />
                      <label htmlFor="uploadFile" className="cursor-pointer">
                        <Upload className="mx-auto mb-2 text-undp-blue" size={32} />
                        <p className="text-sm text-text-dark mb-1">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">
                          ToR, Concept Note, or other relevant documents (PDF, DOC, DOCX, TXT)
                        </p>
                        {formData.uploadFile && (
                          <p className="text-sm text-undp-blue mt-2">
                            <FileText className="inline mr-1" size={16} />
                            {formData.uploadFile.name}
                          </p>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn-secondary"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!formData.scope || !formData.expectedOutputs}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Next: Review
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Review & Submit */}
              {currentStep === 4 && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <h3 className="font-header text-xl font-semibold text-undp-dark-blue mb-4">
                    Review Your Request
                  </h3>

                  <div className="space-y-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-xl p-6">
                    <div>
                      <p className="text-sm font-semibold text-text-dark mb-1">Client Type</p>
                      <p className="text-text-dark">
                        {clientTypes.find(t => t.value === formData.clientType)?.label || 'N/A'}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-semibold text-text-dark mb-1">Name</p>
                        <p className="text-text-dark">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-dark mb-1">Organization</p>
                        <p className="text-text-dark">{formData.organization}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text-dark mb-1">Email</p>
                        <p className="text-text-dark">{formData.email}</p>
                      </div>
                      {formData.phone && (
                        <div>
                          <p className="text-sm font-semibold text-text-dark mb-1">Phone</p>
                          <p className="text-text-dark">{formData.phone}</p>
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-dark mb-1">Purpose</p>
                      <p className="text-text-dark">{formData.purpose}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-dark mb-1">Urgency</p>
                      <p className="text-text-dark">
                        {urgencyLevels.find(u => u.value === formData.urgency)?.label || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-dark mb-1">Scope</p>
                      <p className="text-text-dark">{formData.scope}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-text-dark mb-1">Expected Outputs</p>
                      <p className="text-text-dark">{formData.expectedOutputs}</p>
                    </div>
                    {formData.timeline && (
                      <div>
                        <p className="text-sm font-semibold text-text-dark mb-1">Timeline</p>
                        <p className="text-text-dark">{formData.timeline}</p>
                      </div>
                    )}
                    {formData.uploadFile && (
                      <div>
                        <p className="text-sm font-semibold text-text-dark mb-1">Uploaded File</p>
                        <p className="text-text-dark">
                          <FileText className="inline mr-1" size={16} />
                          {formData.uploadFile.name}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between pt-4">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="btn-secondary"
                    >
                      Previous
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          <span>Submit Request</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </form>
          )}
        </motion.div>

        {/* What Happens Next */}
        {!submitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 card-glass bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30"
          >
            <h3 className="font-header text-lg font-semibold text-undp-dark-blue mb-4 flex items-center">
              <Clock className="mr-2" size={20} />
              What Happens Next
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  1
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-dark mb-1">Triage</p>
                  <p className="text-xs text-text-dark">Request received and reviewed</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  2
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-dark mb-1">Scoping</p>
                  <p className="text-xs text-text-dark">Initial discussion and scoping</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  3
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-dark mb-1">Approval</p>
                  <p className="text-xs text-text-dark">Internal approval process</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  4
                </div>
                <div>
                  <p className="font-semibold text-sm text-text-dark mb-1">Assignment</p>
                  <p className="text-xs text-text-dark">Team assigned and kickoff</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
