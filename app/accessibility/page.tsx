'use client'

import Link from 'next/link'
import { ArrowLeft, Accessibility as AccessibilityIcon } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Accessibility() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <AccessibilityIcon className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold">
              <span className="gradient-text">Accessibility</span>
            </h1>
          </div>

          <div className="card-modern space-y-6">
            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Our Commitment
              </h2>
              <p className="text-text-dark leading-relaxed">
                The UNDP Digital & AI Hub is committed to ensuring digital accessibility for people with disabilities. 
                We strive to make our website accessible and usable by everyone, regardless of ability or technology used.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Accessibility Standards
              </h2>
              <p className="text-text-dark leading-relaxed mb-3">
                We aim to conform to WCAG 2.1 Level AA standards, which include:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Perceivable: Content is available in multiple formats</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Operable: Interface components are keyboard accessible</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Understandable: Content is clear and predictable</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Robust: Compatible with assistive technologies</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Keyboard Navigation</h3>
                  <p className="text-sm text-text-dark">
                    All interactive elements can be accessed using keyboard navigation.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Screen Reader Support</h3>
                  <p className="text-sm text-text-dark">
                    Content is structured with semantic HTML and ARIA labels.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Alt Text</h3>
                  <p className="text-sm text-text-dark">
                    Images include descriptive alternative text.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Color Contrast</h3>
                  <p className="text-sm text-text-dark">
                    Sufficient color contrast for text readability.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Feedback
              </h2>
              <p className="text-text-dark leading-relaxed">
                We welcome feedback on the accessibility of our website. If you encounter accessibility barriers, 
                please contact us at{' '}
                <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue">
                  info.bd@undp.org
                </a>
                {' '}with details about the issue and we will work to address it.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Ongoing Improvements
              </h2>
              <p className="text-text-dark leading-relaxed">
                We continuously work to improve accessibility. Our website is regularly reviewed and updated to 
                enhance usability for all users. We appreciate your patience as we continue to make improvements.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

