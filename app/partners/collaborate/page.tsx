'use client'

import Link from 'next/link'
import { ArrowLeft, Link2, FileText, Users, Target, ArrowRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const collaborationTypes = [
  {
    title: 'Memorandum of Understanding (MoU)',
    description: 'Formal long-term strategic partnerships for joint initiatives and knowledge exchange.',
    steps: [
      'Initial discussion and alignment',
      'Draft MoU document',
      'Internal approvals',
      'Signing ceremony',
      'Implementation planning',
    ],
    duration: '4-8 weeks',
  },
  {
    title: 'Joint Pilots',
    description: 'Collaborative proof-of-concept and pilot project development.',
    steps: [
      'Proposal submission',
      'Technical scoping',
      'Resource allocation',
      'Pilot execution',
      'Evaluation and scaling decision',
    ],
    duration: '3-6 months',
  },
  {
    title: 'Research Collaboration',
    description: 'Joint research initiatives and knowledge production.',
    steps: [
      'Research proposal',
      'Partnership agreement',
      'Research execution',
      'Knowledge sharing',
      'Publication and dissemination',
    ],
    duration: '6-12 months',
  },
  {
    title: 'Capacity Building',
    description: 'Co-delivery of training programs and capacity development.',
    steps: [
      'Needs assessment',
      'Program design',
      'Resource preparation',
      'Training delivery',
      'Follow-up and evaluation',
    ],
    duration: '2-8 weeks',
  },
]

export default function Collaborate() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/partners" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Partners
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <Link2 className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold">
              <span className="gradient-text">How to Collaborate</span>
            </h1>
          </div>

          <p className="text-lg text-text-dark mb-8">
            Learn about collaboration modalities and the process for partnering with UNDP Digital & AI Hub.
          </p>

          {/* Collaboration Types */}
          <div className="space-y-6 mb-12">
            {collaborationTypes.map((type, index) => (
              <motion.div
                key={type.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-modern"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <Link2 className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                      {type.title}
                    </h2>
                    <p className="text-text-dark mb-4">{type.description}</p>
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-text-dark mb-2">Process Steps:</p>
                      <ol className="space-y-2">
                        {type.steps.map((step, idx) => (
                          <li key={idx} className="flex items-start text-sm text-text-dark">
                            <span className="w-6 h-6 bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white rounded-full flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0">
                              {idx + 1}
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Target size={14} />
                      <span>Typical duration: {type.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Eligibility */}
          <div className="card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30 mb-8">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4 flex items-center">
              <Users className="mr-2" size={24} />
              Who Can Collaborate
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Government ministries and agencies',
                'Development partners and iNGOs',
                'AI industry organizations',
                'Academic institutions',
                'UNDP internal teams',
                'Local government institutions',
              ].map((item, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <CheckCircle className="text-undp-blue mt-0.5 flex-shrink-0" size={16} />
                  <span className="text-sm text-text-dark">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Getting Started */}
          <div className="card-modern">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
              Getting Started
            </h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark mb-2">Submit Partnership Inquiry</h3>
                  <p className="text-sm text-text-dark mb-3">
                    Use the Request Support form to express interest in collaboration. Specify your organization, 
                    proposed collaboration type, and objectives.
                  </p>
                  <Link href="/request-support" className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center">
                    Submit Inquiry
                    <ArrowRight className="ml-1" size={14} />
                  </Link>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark mb-2">Initial Discussion</h3>
                  <p className="text-sm text-text-dark">
                    Our team will review your inquiry and schedule an initial discussion to explore collaboration 
                    opportunities and alignment.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark mb-2">Partnership Development</h3>
                  <p className="text-sm text-text-dark">
                    Based on mutual interest, we'll develop a partnership agreement, define scope, and establish 
                    collaboration modalities.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-gradient-to-r from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-text-dark mb-2">Implementation</h3>
                  <p className="text-sm text-text-dark">
                    Begin collaborative activities with regular check-ins, progress reviews, and knowledge sharing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="mt-8 card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30 text-center">
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
              Questions About Collaboration?
            </h3>
            <p className="text-text-dark mb-4">
              Contact us for more information about partnership opportunities.
            </p>
            <Link href="/about/contact" className="btn-primary inline-flex items-center">
              Contact Us
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

