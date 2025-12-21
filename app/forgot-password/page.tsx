'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Mail, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Demo: Simulate password reset request
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light flex items-center justify-center">
      <div className="max-w-md w-full">
        <Link href="/login" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Login
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card-modern"
        >
          {!submitted ? (
            <>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="text-undp-blue" size={32} />
                </div>
                <h1 className="font-header text-3xl font-extrabold text-undp-dark-blue mb-2">
                  Reset Password
                </h1>
                <p className="text-text-dark">
                  Enter your email address and we'll send you a link to reset your password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-text-dark mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue transition-all"
                    placeholder="your.email@example.com"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary"
                >
                  Send Reset Link
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-sm text-text-dark">
                  Remember your password?{' '}
                  <Link href="/login" className="text-undp-blue hover:text-undp-dark-blue font-semibold">
                    Sign in
                  </Link>
                </p>
              </div>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-green-600" size={32} />
              </div>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-2">
                Check Your Email
              </h2>
              <p className="text-text-dark mb-6">
                We've sent a password reset link to <strong>{email}</strong>. Please check your inbox and follow the instructions.
              </p>
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Didn't receive the email? Check your spam folder or try again.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setEmail('')
                  }}
                  className="text-sm text-undp-blue hover:text-undp-dark-blue font-semibold"
                >
                  Try Again
                </button>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200">
                <Link href="/login" className="btn-secondary inline-flex items-center">
                  Back to Login
                  <ArrowLeft className="ml-2" size={16} />
                </Link>
              </div>
            </div>
          )}
        </motion.div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Need help?{' '}
            <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue font-semibold">
              Contact Support
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

