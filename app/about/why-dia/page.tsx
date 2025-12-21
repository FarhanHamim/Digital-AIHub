'use client'

import Link from 'next/link'
import { ArrowLeft, Target, Globe, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

export default function WhyDAI() {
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
            <span className="gradient-text">Why DAI</span>
          </h1>

          <div className="card-modern space-y-8">
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Globe className="mr-2" size={24} />
                Bangladesh Context
              </h2>
              <p className="text-text-dark leading-relaxed mb-4">
                Bangladesh is experiencing rapid digital transformation, with increasing adoption of digital 
                services and AI technologies across government and development sectors. However, there are 
                significant gaps in:
              </p>
              <ul className="space-y-2 text-text-dark">
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Strategic guidance on digital transformation and AI adoption</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Technical capacity and expertise for complex digital initiatives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Coordination and knowledge sharing across initiatives</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Responsible AI frameworks and governance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-undp-blue mr-3 mt-1">•</span>
                  <span>Reusable tools and solutions to avoid duplication</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <Target className="mr-2" size={24} />
                UNDP Value Proposition
              </h2>
              <p className="text-text-dark leading-relaxed mb-4">
                DAI addresses these gaps by providing:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Centralized Expertise</h3>
                  <p className="text-sm text-text-dark">
                    A single point of access for digital innovation support across UNDP programs and government partners.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Knowledge Hub</h3>
                  <p className="text-sm text-text-dark">
                    Repository of reusable tools, templates, and best practices to accelerate digital initiatives.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Collaboration Platform</h3>
                  <p className="text-sm text-text-dark">
                    Facilitating partnerships between government, UNDP, development partners, and industry.
                  </p>
                </div>
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Responsible AI</h3>
                  <p className="text-sm text-text-dark">
                    Ensuring ethical AI adoption with strong governance frameworks and guardrails.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4 flex items-center">
                <TrendingUp className="mr-2" size={24} />
                Impact & Outcomes
              </h2>
              <p className="text-text-dark leading-relaxed">
                Through our work, DAI enables more efficient, effective, and inclusive digital transformation, 
                helping Bangladesh achieve its development goals while ensuring that digital innovation benefits 
                all citizens, especially the most vulnerable.
              </p>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

