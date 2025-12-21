'use client'

import Link from 'next/link'
import { ArrowLeft, Shield } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Privacy() {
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
            <Shield className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold">
              <span className="gradient-text">Privacy Policy</span>
            </h1>
          </div>

          <div className="card-modern space-y-6">
            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Introduction
              </h2>
              <p className="text-text-dark leading-relaxed">
                The UNDP Digital & AI Hub (DAI) is committed to protecting your privacy. This Privacy Policy 
                explains how we collect, use, and safeguard your personal information when you use our website 
                and services.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Information We Collect
              </h2>
              <p className="text-text-dark leading-relaxed mb-3">
                We may collect the following types of information:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Contact information (name, email, phone number, organization)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Service request details and project information</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Usage data and website analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Login credentials (for portal access)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                How We Use Your Information
              </h2>
              <p className="text-text-dark leading-relaxed mb-3">
                We use collected information to:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Process and respond to service requests</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Provide technical support and collaboration</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Send updates and communications (with your consent)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Improve our services and website functionality</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Data Security
              </h2>
              <p className="text-text-dark leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. All data is stored securely and 
                access is restricted to authorized personnel only.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Contact Us
              </h2>
              <p className="text-text-dark leading-relaxed">
                If you have questions about this Privacy Policy or wish to exercise your rights regarding your 
                personal data, please contact us at{' '}
                <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue">
                  info.bd@undp.org
                </a>
              </p>
            </section>

            <section className="pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

