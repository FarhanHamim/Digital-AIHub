'use client'

import Link from 'next/link'
import { ArrowLeft, Building2, Target, Users, GraduationCap, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const audiences = [
  {
    id: 'government',
    title: 'Government Clients',
    icon: Building2,
    description: 'Ministries, agencies, and local government institutions seeking digital transformation support.',
    needs: [
      'Strategic guidance on digital transformation',
      'Technical support for service design and delivery',
      'Capacity building for government officials',
      'AI pilot development and implementation',
      'Data governance and DPI guidance',
    ],
    howWeHelp: 'We provide end-to-end support from strategy to implementation, helping government agencies modernize services and adopt responsible AI practices.',
  },
  {
    id: 'undp-projects',
    title: 'UNDP Projects',
    icon: Target,
    description: 'UNDP projects requiring technical guidance, capacity building, and digital solutions.',
    needs: [
      'Technical advisory and guidance',
      'Digital solution design and prototyping',
      'Capacity development programs',
      'Quality assurance and monitoring',
      'Innovation support and pilot development',
    ],
    howWeHelp: 'We embed digital innovation capabilities within UNDP projects, providing reusable tools, templates, and technical expertise.',
  },
  {
    id: 'partners',
    title: 'Development Partners & iNGOs',
    icon: Users,
    description: 'International partners and iNGOs collaborating on innovation and digital initiatives.',
    needs: [
      'Joint innovation initiatives',
      'Knowledge exchange and learning',
      'Co-creation of digital solutions',
      'Partnership facilitation',
      'Innovation branding and visibility',
    ],
    howWeHelp: 'We facilitate collaboration through joint pilots, research initiatives, and knowledge sharing programs.',
  },
  {
    id: 'industry-academia',
    title: 'AI Industry & Academia',
    icon: GraduationCap,
    description: 'Industry partners and academic institutions for research, co-creation, and knowledge exchange.',
    needs: [
      'Research collaboration',
      'Talent and knowledge exchange',
      'Co-creation opportunities',
      'Event participation',
      'Innovation partnerships',
    ],
    howWeHelp: 'We connect industry and academia with development challenges, facilitating research partnerships and innovation co-creation.',
  },
]

export default function ForWhom() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        <Link href="/about" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to About
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6">
            <span className="gradient-text">For Whom</span>
          </h1>
          <p className="text-lg text-text-dark max-w-3xl">
            DAI serves multiple audiences, each with distinct needs. Learn how we support each group.
          </p>
        </motion.div>

        <div className="space-y-12">
          {audiences.map((audience, index) => {
            const IconComponent = audience.icon
            return (
              <motion.div
                key={audience.id}
                id={audience.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card-modern"
              >
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center flex-shrink-0">
                    <IconComponent className="text-white" size={32} />
                  </div>
                  <div>
                    <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-2">
                      {audience.title}
                    </h2>
                    <p className="text-text-dark">{audience.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-header text-lg font-semibold text-undp-dark-blue mb-3">
                      What They Need
                    </h3>
                    <ul className="space-y-2">
                      {audience.needs.map((need, idx) => (
                        <li key={idx} className="flex items-start text-text-dark text-sm">
                          <span className="text-undp-blue mr-2 mt-1">•</span>
                          <span>{need}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-header text-lg font-semibold text-undp-dark-blue mb-3">
                      How We Help
                    </h3>
                    <p className="text-text-dark text-sm leading-relaxed">
                      {audience.howWeHelp}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <Link
                    href="/request-support"
                    className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                  >
                    Request support for {audience.title}
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

