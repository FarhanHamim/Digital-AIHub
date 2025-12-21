'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'

export default function Login() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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
    const newErrors: { email?: string; password?: string } = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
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

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Set login state in localStorage
    // In a real app, you'd fetch user data from API
    // For demo, we'll use a default or stored user data
    const storedUserData = localStorage.getItem('userData')
    if (!storedUserData) {
      // If no user data exists, create default from email
      const emailParts = formData.email.split('@')[0].split('.')
      const defaultName = emailParts.map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ')
      const userData = {
        name: defaultName,
        email: formData.email,
        organization: 'UNDP Bangladesh',
      }
      localStorage.setItem('userData', JSON.stringify(userData))
    }
    
    localStorage.setItem('isLoggedIn', 'true')
    
    // Dispatch custom event to notify Navbar of login
    window.dispatchEvent(new Event('login'))
    
    setIsSubmitting(false)
    
    // Redirect to dashboard
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light flex items-center justify-center">
      <div className="max-w-md w-full">
        {/* Logo and Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-block mb-6">
            <div className="relative h-14 sm:h-16 w-auto flex items-center justify-center mx-auto">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/UNDP_logo.svg/1011px-UNDP_logo.svg.png"
                alt="UNDP Logo"
                width={160}
                height={64}
                className="object-contain h-full w-auto max-h-[64px]"
                priority
                sizes="(max-width: 640px) 140px, 160px"
              />
            </div>
          </Link>
          <h1 className="font-header text-3xl sm:text-4xl font-extrabold mb-2">
            <span className="gradient-text">Welcome Back</span>
          </h1>
          <p className="text-sm sm:text-base text-text-dark">
            Sign in to access UNDP Digital & AI Hub
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-modern"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                Email Address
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

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-text-dark mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full pl-12 pr-12 py-4 bg-white/90 backdrop-blur-sm border-2 rounded-xl focus:outline-none focus:ring-2 transition-all ${
                    errors.password
                      ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                      : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                  } shadow-md`}
                  placeholder="Enter your password"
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
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
                <span className="text-sm text-text-dark">Remember me</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-text-dark">
              Don't have an account?{' '}
              <Link
                href="/signup"
                className="font-semibold text-undp-blue hover:text-undp-dark-blue transition-colors inline-flex items-center space-x-1"
              >
                <span>Sign up</span>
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
            By signing in, you agree to UNDP's Terms of Service and Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  )
}

