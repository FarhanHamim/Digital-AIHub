'use client'

import { useState } from 'react'
import { Send, CheckCircle, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

interface NewsletterSubscriptionProps {
  variant?: 'default' | 'compact'
  placeholder?: string
}

export default function NewsletterSubscription({ 
  variant = 'default',
  placeholder = 'your.email@undp.org'
}: NewsletterSubscriptionProps) {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setIsSubmitting(false)
    setSubscribed(true)
    setEmail('')

    // Reset success message after 5 seconds
    setTimeout(() => {
      setSubscribed(false)
    }, 5000)
  }

  if (variant === 'compact') {
    return (
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          required
          className="flex-1 px-4 py-2.5 sm:py-2 text-base sm:text-sm bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50"
        />
        <button
          type="submit"
          disabled={isSubmitting || subscribed}
          className="px-4 py-2.5 sm:py-2 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px] sm:min-h-0 touch-manipulation"
        >
          {subscribed ? (
            <CheckCircle size={18} className="text-white" />
          ) : isSubmitting ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Send size={18} className="text-white" />
          )}
        </button>
      </form>
    )
  }

  return (
    <div className="card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30">
      {subscribed ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-4"
        >
          <CheckCircle className="text-green-600 mx-auto mb-2" size={32} />
          <p className="text-text-dark font-semibold">Successfully subscribed!</p>
          <p className="text-sm text-text-dark mt-1">You'll receive updates via email.</p>
        </motion.div>
      ) : (
        <>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center">
              <Mail className="text-white" size={24} />
            </div>
            <div>
              <h3 className="font-header text-lg font-bold text-undp-dark-blue">
                Subscribe to Newsletter
              </h3>
              <p className="text-sm text-text-dark">
                Stay updated with DAI news, events, and resources
              </p>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              required
              className="flex-1 px-4 py-3 text-base sm:text-sm bg-white border-2 border-gray-200 rounded-lg text-text-dark placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  <span>Subscribing...</span>
                </>
              ) : (
                <>
                  <Send className="mr-2" size={18} />
                  <span>Subscribe</span>
                </>
              )}
            </button>
          </form>
          <p className="text-xs text-gray-600 mt-3">
            By subscribing, you agree to receive updates from UNDP Digital & AI Hub. 
            You can unsubscribe at any time.
          </p>
        </>
      )}
    </div>
  )
}

