'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { User, Mail, Building2, Phone, ArrowLeft, Save, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function EditProfile() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    phone: '',
    address: '',
  })
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    organization?: string
    phone?: string
  }>({})

  // Load user data on mount
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
      return
    }

    const storedUserData = localStorage.getItem('userData')
    if (storedUserData) {
      try {
        const parsed = JSON.parse(storedUserData)
        setFormData({
          name: parsed.name || '',
          email: parsed.email || '',
          organization: parsed.organization || '',
          phone: parsed.phone || '+880 ',
          address: parsed.address || '',
        })
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [router])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined,
      })
    }
  }

  const validateForm = () => {
    const newErrors: typeof errors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required'
    }

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.organization.trim()) {
      newErrors.organization = 'Organization is required'
    }

    if (formData.phone && !/^\+?\d{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Phone number is invalid'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Update user data in localStorage
      const userData = {
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        phone: formData.phone,
        address: formData.address,
      }
      localStorage.setItem('userData', JSON.stringify(userData))
      
      // Redirect to dashboard
      router.push('/dashboard')
    } catch (error) {
      console.error('Update error:', error)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center space-x-2 text-undp-blue hover:text-undp-dark-blue mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-semibold">Back to Dashboard</span>
          </Link>
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2">
            <span className="gradient-text">Edit Profile</span>
          </h1>
          <p className="text-base sm:text-lg text-text-dark">
            Update your personal information and preferences
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-modern"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-text-dark mb-2">
                Full Name <span className="text-undp-red">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.name
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="Enter your full name"
                />
              </div>
              {errors.name && (
                <p className="mt-2 text-sm text-undp-red">{errors.name}</p>
              )}
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                Email Address <span className="text-undp-red">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.email
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="your.email@undp.org"
                />
              </div>
              {errors.email && (
                <p className="mt-2 text-sm text-undp-red">{errors.email}</p>
              )}
            </div>

            {/* Organization Field */}
            <div>
              <label htmlFor="organization" className="block text-sm font-semibold text-text-dark mb-2">
                Organization <span className="text-undp-red">*</span>
              </label>
              <div className="relative">
                <Building2 className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  id="organization"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.organization
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="UNDP Bangladesh"
                />
              </div>
              {errors.organization && (
                <p className="mt-2 text-sm text-undp-red">{errors.organization}</p>
              )}
            </div>

            {/* Phone Field */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-text-dark mb-2">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-4 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.phone
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="+880 1234 567890"
                />
              </div>
              {errors.phone && (
                <p className="mt-2 text-sm text-undp-red">{errors.phone}</p>
              )}
            </div>

            {/* Address Field */}
            <div>
              <label htmlFor="address" className="block text-sm font-semibold text-text-dark mb-2">
                Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-4 top-4 text-gray-400" size={20} />
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full pl-12 pr-4 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all text-base resize-none"
                  placeholder="Enter your address"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
              <Link
                href="/dashboard"
                className="btn-secondary flex items-center justify-center space-x-2 text-center"
              >
                <span>Cancel</span>
              </Link>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}

