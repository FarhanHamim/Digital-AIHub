'use client'

import Link from 'next/link'
import { Building2, Users, ArrowRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '@/data/projects'

// Group projects by client/partner
const clientGroups = [
  {
    name: 'Local Government Institutions',
    category: 'Government',
    logo: null,
    supportTypes: ['Digital Transformation', 'Capacity Building', 'Service Design', 'Policy Guidance'],
    projects: projects.filter(p => p.partner.includes('Local Government')),
  },
  {
    name: 'Dhaka North City Corporation',
    category: 'Local Government',
    logo: null,
    supportTypes: ['Innovation Lab', 'Pilot Projects', 'Urban Solutions'],
    projects: projects.filter(p => p.partner.includes('DNCC')),
  },
  {
    name: 'Directorate General of Health Services',
    category: 'Health',
    logo: null,
    supportTypes: ['System Design', 'Technical Advisory', 'Health Information Systems'],
    projects: projects.filter(p => p.partner.includes('DGHS')),
  },
  {
    name: 'Ministry of Environment',
    category: 'Environment',
    logo: null,
    supportTypes: ['Data Platform', 'Climate Solutions', 'Monitoring Systems'],
    projects: projects.filter(p => p.partner.includes('Environment')),
  },
]

export default function CurrentClients() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Current Clients</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Government ministries, agencies, and partners we support with digital innovation and AI solutions.
          </p>
        </motion.div>

        {/* Client Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {['Government', 'Local Government', 'Health', 'Environment'].map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-modern text-center"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="text-white" size={32} />
              </div>
              <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                {category}
              </h3>
              <p className="text-sm text-text-dark">
                {clientGroups.filter(c => c.category === category).length} active clients
              </p>
            </motion.div>
          ))}
        </div>

        {/* Client List */}
        <div className="space-y-8">
          {clientGroups.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-modern"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {client.logo ? (
                  <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <img src={client.logo} alt={client.name} className="max-w-full max-h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 className="text-undp-blue" size={40} />
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-2">
                        {client.name}
                      </h2>
                      <span className="inline-block px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-full text-xs font-semibold">
                        {client.category}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="font-semibold text-text-dark mb-2 flex items-center">
                      <CheckCircle className="mr-2 text-undp-blue" size={16} />
                      Support Types Provided
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {client.supportTypes.map((type, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-3 py-1 rounded-lg"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {client.projects.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-text-dark mb-2">Related Projects</h3>
                      <div className="space-y-2">
                        {client.projects.map((project) => (
                          <Link
                            key={project.id}
                            href={`/portfolio/${project.id}`}
                            className="block p-3 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all group"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-semibold text-sm text-text-dark group-hover:text-undp-blue transition-colors">
                                  {project.title}
                                </p>
                                <p className="text-xs text-gray-600 mt-1">{project.status}</p>
                              </div>
                              <ArrowRight className="text-undp-blue group-hover:translate-x-1 transition-transform" size={16} />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30 text-center"
        >
          <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
            Interested in Becoming a Client?
          </h3>
          <p className="text-text-dark mb-6 max-w-2xl mx-auto">
            Government agencies and partners can request support through our service request system.
          </p>
          <Link href="/request-support" className="btn-primary inline-flex items-center">
            Request Support
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

