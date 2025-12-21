'use client'

import Link from 'next/link'
import { ArrowLeft, Users, Target, Building2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WhoWeAre() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/about" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to About
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6">
            <span className="gradient-text">Who We Are</span>
          </h1>

          <div className="card-modern space-y-6">
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Building2 className="mr-2" size={24} />
                Our Story
              </h2>
              <p className="text-text-dark leading-relaxed mb-4">
                The UNDP Digital & AI Hub (DAI) is embedded within existing UNDP Bangladesh programs, 
                not a standalone unit. We work collaboratively across portfolios to enable digital innovation 
                and responsible AI adoption.
              </p>
              <p className="text-text-dark leading-relaxed">
                Established to serve as a catalytic enabler, DAI bridges the gap between digital innovation 
                potential and practical implementation, supporting both government and UNDP initiatives in 
                their digital transformation journeys.
              </p>
            </section>

            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Target className="mr-2" size={24} />
                Our Mandate
              </h2>
              <ul className="space-y-3 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Provide strategic advisory and technical support for digital transformation initiatives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Enable responsible AI adoption across government and UNDP programs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Build capacity through training, workshops, and knowledge sharing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Facilitate collaboration between government, UNDP, partners, and industry</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Develop reusable tools, templates, and digital solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Support innovation pipeline and pilot projects</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Users className="mr-2" size={24} />
                Our Mission
              </h2>
              <p className="text-text-dark leading-relaxed text-lg font-semibold">
                To be a catalytic enabler of digital innovation and responsible AI, driving inclusive, 
                sustainable development in Bangladesh through strategic support, capacity building, and 
                collaborative partnerships.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

