'use client'

import Link from 'next/link'
import { partners, collaborationModalities } from '@/data/partners'
import { Building2, Users, ArrowRight, ExternalLink, Link2, Download } from 'lucide-react'
import { motion } from 'framer-motion'

const categoryLabels: Record<string, string> = {
  'undp-internal': 'UNDP Internal',
  'dp-ingo': 'Development Partners / iNGOs',
  'government': 'Government',
  'industry': 'AI Industry',
  'academia': 'Academia',
}

const categoryIcons: Record<string, any> = {
  'undp-internal': Building2,
  'dp-ingo': Link2,
  'government': Building2,
  'industry': Building2,
  'academia': Users,
}

export default function Partners() {
  const groupedPartners = partners.reduce((acc, partner) => {
    if (!acc[partner.category]) {
      acc[partner.category] = []
    }
    acc[partner.category].push(partner)
    return acc
  }, {} as Record<string, typeof partners>)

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
            <span className="gradient-text">Partners</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Collaborating with government, UNDP, development partners, industry, and academia to drive digital innovation.
          </p>
        </motion.div>

        {/* Collaboration Modalities */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Link2 className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              How We Collaborate
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {collaborationModalities.map((modality, index) => (
              <motion.div
                key={modality.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern text-center"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Link2 className="text-white" size={24} />
                </div>
                <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                  {modality.type}
                </h3>
                <p className="text-text-dark text-sm">{modality.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Partners by Category */}
        {Object.entries(groupedPartners).map(([category, categoryPartners]) => {
          const IconComponent = categoryIcons[category]
          return (
            <section key={category} className="mb-20">
              <div className="flex items-center space-x-3 mb-8">
                {IconComponent && <IconComponent className="text-undp-blue" size={32} />}
                <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                  {categoryLabels[category]}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryPartners.map((partner, index) => (
                  <motion.div
                    key={partner.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="card-modern group"
                  >
                    {partner.logo && (
                      <div className="mb-4 h-16 flex items-center">
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                      {partner.name}
                    </h3>
                    <p className="text-text-dark text-sm mb-4">{partner.description}</p>
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-text-dark mb-2">Collaboration Types:</p>
                      <div className="flex flex-wrap gap-2">
                        {partner.collaborationTypes.map((type, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-2 py-1 rounded"
                          >
                            {type}
                          </span>
                        ))}
                      </div>
                    </div>
                    {partner.website && (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                      >
                        Visit website
                        <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                      </a>
                    )}
                  </motion.div>
                ))}
              </div>
            </section>
          )
        })}

        {/* Partner Onboarding */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30"
        >
          <div className="text-center">
            <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
              Interested in Partnering?
            </h3>
            <p className="text-text-dark mb-6 max-w-2xl mx-auto">
              We welcome collaboration opportunities with government agencies, development partners, industry, and academia. 
              Learn more about how to collaborate with DAI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/partners/collaborate" className="btn-primary inline-flex items-center">
                How to Collaborate
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <a
                href="/demo-files/partnership-guide.pdf"
                download
                className="btn-secondary inline-flex items-center"
              >
                Download Partnership Guide
                <Download className="ml-2" size={20} />
              </a>
              <Link href="/request-support" className="btn-secondary inline-flex items-center">
                Request Partnership
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

