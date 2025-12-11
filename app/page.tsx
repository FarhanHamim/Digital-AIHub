'use client'

import Link from 'next/link'
import { ArrowRight, GraduationCap, Users, Lightbulb, Megaphone } from 'lucide-react'
import { strategicFocusAreas } from '@/data/strategicFocus'
import { motion } from 'framer-motion'

const iconMap: Record<string, any> = {
  GraduationCap,
  Users,
  Lightbulb,
  Megaphone,
}

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-undp-blue/5 via-white to-undp-dark-blue/5 section-padding">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <span className="px-4 py-2 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 backdrop-blur-sm rounded-full text-undp-blue font-semibold text-sm border border-undp-blue/30">
                Digital Innovation Hub
              </span>
            </motion.div>
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 sm:mb-6 leading-tight px-2">
              <span className="bg-gradient-to-r from-undp-blue via-undp-dark-blue to-undp-blue bg-clip-text text-transparent">
                Building a Coherent Digital & AI Hub
              </span>
              <br />
              <span className="text-undp-dark-blue">Towards Digital by Design</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-text-dark mb-6 sm:mb-8 lg:mb-10 leading-relaxed max-w-3xl mx-auto px-4">
              A catalytic enabler of digital innovation and responsible AI to drive inclusive, sustainable development
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/knowledge" className="btn-primary inline-flex items-center justify-center">
                  Explore Our Tools
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/request-support" className="btn-secondary inline-flex items-center justify-center">
                  Request Support
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strategic Focus Grid */}
      <section className="section-padding bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-undp-blue/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-header text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 px-4">
              <span className="gradient-text">Strategic Focus Areas</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto px-4">
              Our four key pillars driving digital transformation and responsible AI adoption
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {strategicFocusAreas.map((area, index) => {
              const IconComponent = iconMap[area.icon]
              return (
                <motion.div
                  key={area.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                  whileHover={{ y: -8 }}
                  className="card-modern text-center group"
                >
                  <div className="flex justify-center mb-6">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:from-undp-blue/30 group-hover:to-undp-dark-blue/30 transition-all duration-300"
                    >
                      {IconComponent && <IconComponent className="text-undp-blue" size={36} />}
                    </motion.div>
                  </div>
                  <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-4 group-hover:text-undp-blue transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-text-dark text-sm leading-relaxed">
                    {area.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="section-padding bg-gradient-to-br from-bg-light via-white to-bg-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,110,176,0.05),transparent)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/knowledge" className="card-glass group block h-full">
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <ArrowRight className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Knowledge & Tools
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Access frameworks, guidelines, and tools for digital innovation
                </p>
                <span className="text-undp-blue font-semibold text-sm inline-flex items-center group-hover:gap-2 transition-all">
                  Explore Resources
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/portfolio" className="card-glass group block h-full">
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <ArrowRight className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Portfolio Repository
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Browse reusable technical assets and code repositories
                </p>
                <span className="text-undp-blue font-semibold text-sm inline-flex items-center group-hover:gap-2 transition-all">
                  View Portfolio
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </span>
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/projects" className="card-glass group block h-full">
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <ArrowRight className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Project Case Studies
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Learn from ongoing collaborations and digital initiatives
                </p>
                <span className="text-undp-blue font-semibold text-sm inline-flex items-center group-hover:gap-2 transition-all">
                  See Projects
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

