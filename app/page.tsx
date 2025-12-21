'use client'

import Link from 'next/link'
import { ArrowRight, TrendingUp, Users, Target, Calendar, Award, Package, ArrowDownCircle } from 'lucide-react'
import { strategicFocusAreas } from '@/data/strategicFocus'
import { events } from '@/data/events'
import { projects } from '@/data/projects'
import { portfolioItems } from '@/data/portfolio'
import { metrics } from '@/data/achievements'
import { motion } from 'framer-motion'
import { format, parseISO, isFuture } from 'date-fns'

const iconMap: Record<string, any> = {
  GraduationCap: Users,
  Users: Users,
  Lightbulb: Target,
  Megaphone: ArrowRight,
}

export default function Home() {
  // Get upcoming events
  const upcomingEvents = events
    .filter(event => {
      const eventDate = parseISO(event.date)
      return isFuture(eventDate) || event.status === 'Upcoming'
    })
    .slice(0, 3)

  // Get featured projects
  const featuredProjects = projects.slice(0, 3)

  // Get featured products
  const featuredProducts = portfolioItems.slice(0, 3)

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
                <Link href="/request-support" className="btn-primary inline-flex items-center justify-center">
                  Request Support
                  <ArrowRight className="ml-2" size={20} />
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/services" className="btn-secondary inline-flex items-center justify-center">
                  Explore Services
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link href="/portfolio" className="btn-secondary inline-flex items-center justify-center">
                  View Portfolio
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-header text-2xl sm:text-3xl font-bold text-undp-dark-blue mb-4">
              Our Impact
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 px-4 sm:px-0">
            {Object.entries(metrics).slice(0, 6).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="card-modern text-center p-3 sm:p-4"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold gradient-text mb-2">
                  {value}+
                </div>
                <div className="text-xs sm:text-sm text-text-dark capitalize leading-tight">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section className="section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-header text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Featured Highlights</span>
            </h2>
            <p className="text-text-dark max-w-3xl mx-auto">
              Recent achievements, current missions, and flagship products
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Featured Projects */}
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <div className="flex items-center space-x-2 mb-3">
                  <Target className="text-undp-blue" size={20} />
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    project.status === 'Ongoing' ? 'bg-green-100 text-green-700' :
                    project.status === 'Completed' ? 'bg-gray-100 text-gray-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-dark text-sm mb-4">{project.description}</p>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                >
                  Learn more
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Support */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="font-header text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">How We Support Government & UNDP Projects</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-0">
            {[
              { step: '1', title: 'Request Support', desc: 'Submit your service request through our guided form' },
              { step: '2', title: 'Triage & Scoping', desc: 'We review and scope your needs with initial discussion' },
              { step: '3', title: 'Approval & Assignment', desc: 'Internal approval and team assignment process' },
              { step: '4', title: 'Delivery & Support', desc: 'Service delivery with ongoing support and monitoring' },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-lg sm:text-xl">
                  {item.step}
                </div>
                <h3 className="font-header text-base sm:text-lg font-bold text-undp-dark-blue mb-2">
                  {item.title}
                </h3>
                <p className="text-text-dark text-xs sm:text-sm px-2">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Focus Grid */}
      <section className="section-padding bg-gradient-to-br from-white via-bg-light to-white relative">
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

      {/* Upcoming Events Banner */}
      {upcomingEvents.length > 0 && (
        <section className="section-padding bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="font-header text-2xl sm:text-3xl font-bold text-undp-dark-blue mb-2">
                Upcoming Events
              </h2>
              <Link href="/media-events" className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue">
                View all events
                <ArrowRight className="ml-2" size={16} />
              </Link>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card-modern"
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Calendar className="text-undp-blue" size={18} />
                    <span className="text-xs font-semibold text-undp-blue bg-undp-blue/10 px-2 py-1 rounded">
                      {event.type}
                    </span>
                  </div>
                  <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                    {event.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-3">{event.description}</p>
                  <div className="text-xs text-gray-600">
                    {format(parseISO(event.date), 'MMM d, yyyy')}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quick Links Section */}
      <section className="section-padding bg-gradient-to-br from-bg-light via-white to-bg-light relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,110,176,0.05),transparent)]"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            <motion.div
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <Link href="/services" className="card-glass group block h-full">
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Package className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Services & Products
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Explore our comprehensive services and reusable products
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
                  <Target className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Portfolio
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Browse our project portfolio and case studies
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
              <Link href="/learning" className="card-glass group block h-full">
                <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-3 group-hover:gradient-text transition-all">
                  Learning & Capacity
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  Access courses, programs, and learning resources
                </p>
                <span className="text-undp-blue font-semibold text-sm inline-flex items-center group-hover:gap-2 transition-all">
                  Explore Learning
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
