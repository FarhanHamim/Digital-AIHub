'use client'

import Link from 'next/link'
import { ArrowLeft, FileText } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Terms() {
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
            <FileText className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold">
              <span className="gradient-text">Terms of Use</span>
            </h1>
          </div>

          <div className="card-modern space-y-6">
            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Acceptance of Terms
              </h2>
              <p className="text-text-dark leading-relaxed">
                By accessing and using the UNDP Digital & AI Hub website, you accept and agree to be bound by 
                these Terms of Use. If you do not agree with these terms, please do not use this website.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Use of Website
              </h2>
              <p className="text-text-dark leading-relaxed mb-3">
                You agree to use this website only for lawful purposes and in a manner that does not:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Infringe upon the rights of others</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Violate any applicable laws or regulations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Interfere with or disrupt the website or servers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Attempt to gain unauthorized access to any part of the website</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Intellectual Property
              </h2>
              <p className="text-text-dark leading-relaxed">
                All content on this website, including text, graphics, logos, and software, is the property of 
                UNDP or its content suppliers and is protected by copyright and other intellectual property laws. 
                You may not reproduce, distribute, or create derivative works without prior written permission.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Service Requests
              </h2>
              <p className="text-text-dark leading-relaxed">
                Submission of service requests does not guarantee acceptance. UNDP reserves the right to review, 
                approve, or decline requests based on capacity, alignment with objectives, and other factors. 
                All service requests are subject to UNDP's internal approval processes.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Limitation of Liability
              </h2>
              <p className="text-text-dark leading-relaxed">
                UNDP shall not be liable for any direct, indirect, incidental, or consequential damages arising 
                from the use or inability to use this website or its services.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Changes to Terms
              </h2>
              <p className="text-text-dark leading-relaxed">
                UNDP reserves the right to modify these Terms of Use at any time. Continued use of the website 
                after changes constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Contact
              </h2>
              <p className="text-text-dark leading-relaxed">
                For questions about these Terms of Use, please contact us at{' '}
                <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue">
                  info.bd@undp.org
                </a>
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

