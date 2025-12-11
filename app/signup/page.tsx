'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, User, Building2, ArrowRight, Eye, EyeOff, CheckCircle } from 'lucide-react'

export default function Signup() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    organization?: string
    password?: string
    confirmPassword?: string
    agreeToTerms?: string
  }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFormData({
      ...formData,
      [e.target.name]: value,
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

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions'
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

      // Store user data in localStorage
      const userData = {
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
      }
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('userData', JSON.stringify(userData))
      
      // Dispatch custom event to notify Navbar of login
      window.dispatchEvent(new Event('login'))
      
      // Redirect to dashboard
      router.push('/dashboard')
    } catch (error) {
      console.error('Signup error:', error)
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light flex items-center justify-center py-12">
      <div className="max-w-md w-full">
        {/* Logo and Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-block mb-6">
            <div className="relative h-16 w-auto flex items-center justify-center mx-auto">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/UNDP_logo.svg/1011px-UNDP_logo.svg.png"
                alt="UNDP Logo"
                width={160}
                height={64}
                className="object-contain h-full w-auto"
                priority
              />
            </div>
          </Link>
          <h1 className="font-header text-3xl sm:text-4xl font-extrabold mb-2">
            <span className="gradient-text">Create Account</span>
          </h1>
          <p className="text-sm sm:text-base text-text-dark">
            Join UNDP Digital & AI Hub to access resources and tools
          </p>
        </motion.div>

        {/* Signup Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-modern"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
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
                  placeholder="John Doe"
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

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-text-dark mb-2">
                Password <span className="text-undp-red">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-12 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.password
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-undp-blue transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-2 text-sm text-undp-red">{errors.password}</p>
              )}
              <p className="mt-2 text-xs text-text-dark">
                Must be at least 8 characters with uppercase, lowercase, and number
              </p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-text-dark mb-2">
                Confirm Password <span className="text-undp-red">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-12 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                    errors.confirmPassword
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="Confirm your password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-undp-blue transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-2 text-sm text-undp-red">{errors.confirmPassword}</p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div>
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
                <span className="text-sm text-text-dark">
                  I agree to the{' '}
                  <Link href="/terms" className="text-undp-blue hover:text-undp-dark-blue font-semibold">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-undp-blue hover:text-undp-dark-blue font-semibold">
                    Privacy Policy
                  </Link>
                  <span className="text-undp-red"> *</span>
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className="mt-2 text-sm text-undp-red">{errors.agreeToTerms}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Creating account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          {/* Sign In Link */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-text-dark">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-undp-blue hover:text-undp-dark-blue transition-colors inline-flex items-center space-x-1"
              >
                <span>Sign in</span>
                <ArrowRight size={16} />
              </Link>
            </p>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-text-dark">
            Need help? Contact{' '}
            <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue font-semibold">
              info.bd@undp.org
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}

