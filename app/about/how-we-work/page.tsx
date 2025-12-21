'use client'

import Link from 'next/link'
import { ArrowLeft, Users, Shield, CheckCircle, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const engagementSteps = [
  {
    step: 1,
    title: 'Request & Triage',
    description: 'Service requests are received and reviewed for alignment with DAI capabilities and priorities.',
  },
  {
    step: 2,
    title: 'Scoping & Planning',
    description: 'Initial discussions to understand needs, define scope, and develop a work plan.',
  },
  {
    step: 3,
    title: 'Approval & Assignment',
    description: 'Internal approval process and assignment of team members or experts.',
  },
  {
    step: 4,
    title: 'Delivery & Support',
    description: 'Service delivery with ongoing support, monitoring, and knowledge transfer.',
  },
]

export default function HowWeWork() {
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
            <span className="gradient-text">How We Work</span>
          </h1>

          <div className="card-modern space-y-8">
            {/* Engagement Model */}
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Users className="mr-2" size={24} />
                Engagement Model
              </h2>
              <p className="text-text-dark leading-relaxed mb-6">
                Our engagement follows a structured process to ensure effective support and clear communication:
              </p>
              <div className="space-y-4">
                {engagementSteps.map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text-dark mb-1">{item.title}</h3>
                      <p className="text-sm text-text-dark">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Governance */}
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <CheckCircle className="mr-2" size={24} />
                Governance
              </h2>
              <p className="text-text-dark leading-relaxed mb-4">
                DAI operates under UNDP Bangladesh governance structures with:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Clear approval processes for service requests and assignments</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Regular portfolio reviews and strategic alignment</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Quality assurance and monitoring frameworks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Transparent reporting and impact assessment</span>
                </li>
              </ul>
            </section>

            {/* Ethics & Responsible AI */}
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Shield className="mr-2" size={24} />
                Ethics & Responsible AI
              </h2>
              <p className="text-text-dark leading-relaxed mb-4">
                DAI is committed to responsible AI and ethical digital innovation:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Human-Centered Design</h3>
                  <p className="text-sm text-text-dark">
                    All solutions prioritize user needs and accessibility, ensuring inclusive design.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Privacy & Security</h3>
                  <p className="text-sm text-text-dark">
                    Strong data protection measures and privacy safeguards in all initiatives.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Transparency</h3>
                  <p className="text-sm text-text-dark">
                    Clear documentation and explainable AI practices for accountability.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Bias Mitigation</h3>
                  <p className="text-sm text-text-dark">
                    Active measures to identify and address algorithmic bias and discrimination.
                  </p>
                </div>
              </div>
            </section>

            {/* Get Started */}
            <section className="pt-6 border-t border-gray-200">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Ready to Engage?
              </h2>
              <p className="text-text-dark mb-6">
                Submit a service request to get started with DAI support.
              </p>
              <Link href="/request-support" className="btn-primary inline-flex items-center">
                Request Support
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

