'use client'

import Link from 'next/link'
import { ArrowRight, Users, Target, Building2, GraduationCap, Briefcase, Award, Mail, Clock, MapPin, Phone, FileText, Download } from 'lucide-react'
import { motion } from 'framer-motion'

const audienceTiles = [
  {
    title: 'Government Clients',
    icon: Building2,
    description: 'Ministries, agencies, and local government institutions seeking digital transformation support.',
    link: '/about/for-whom#government',
  },
  {
    title: 'UNDP Projects',
    icon: Target,
    description: 'UNDP projects requiring technical guidance, capacity building, and digital solutions.',
    link: '/about/for-whom#undp-projects',
  },
  {
    title: 'Development Partners',
    icon: Users,
    description: 'International partners and iNGOs collaborating on innovation and digital initiatives.',
    link: '/about/for-whom#partners',
  },
  {
    title: 'AI Industry & Academia',
    icon: GraduationCap,
    description: 'Industry partners and academic institutions for research, co-creation, and knowledge exchange.',
    link: '/about/for-whom#industry-academia',
  },
]

export default function About() {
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
            <span className="gradient-text">About DAI</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            The Digital & AI Hub is embedded within existing UNDP programs, working collaboratively across portfolios to enable digital innovation and responsible AI adoption.
          </p>
        </motion.div>

        {/* Quick Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <Link href="/about/who-we-are" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Users className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              Who We Are
            </h3>
            <p className="text-text-dark text-sm mb-4">Unit story, mandate, and mission</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>

          <Link href="/about/why-dia" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Target className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              Why DAI
            </h3>
            <p className="text-text-dark text-sm mb-4">Bangladesh context and UNDP value proposition</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>

          <Link href="/about/for-whom" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Users className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              For Whom
            </h3>
            <p className="text-text-dark text-sm mb-4">Our target audiences and their needs</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>

          <Link href="/about/how-we-work" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Briefcase className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              How We Work
            </h3>
            <p className="text-text-dark text-sm mb-4">Engagement model, governance, and ethics</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>

          <Link href="/about/team" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Award className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              Team & Expertise
            </h3>
            <p className="text-text-dark text-sm mb-4">Meet our team and expertise areas</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>

          <Link href="/about/contact" className="card-modern group">
            <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center mb-4">
              <Mail className="text-white" size={24} />
            </div>
            <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
              Contact
            </h3>
            <p className="text-text-dark text-sm mb-4">Office hours, engagement channels, and contact information</p>
            <span className="inline-flex items-center text-sm font-semibold text-undp-blue group-hover:gap-2 transition-all">
              Learn more
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </span>
          </Link>
        </div>

        {/* For Whom Preview */}
        <section className="mb-16">
          <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8 text-center">
            Our Audiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {audienceTiles.map((audience, index) => {
              const IconComponent = audience.icon
              return (
                <motion.div
                  key={audience.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern text-center group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="text-undp-blue" size={32} />
                  </div>
                  <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                    {audience.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-4">{audience.description}</p>
                  <Link
                    href={audience.link}
                    className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                  >
                    Learn more
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Downloadable Resources */}
        <section className="card-modern mb-16">
          <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
            Download Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/demo-files/dai-overview-brochure.pdf"
              download
              className="flex items-center space-x-3 p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all group"
            >
              <FileText className="text-undp-blue" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">DAI Overview Brochure</p>
                <p className="text-xs text-gray-600">PDF • 2.5 MB</p>
              </div>
              <Download className="text-undp-blue group-hover:scale-110 transition-transform" size={18} />
            </a>
            <a
              href="/demo-files/partnership-guide.pdf"
              download
              className="flex items-center space-x-3 p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all group"
            >
              <FileText className="text-undp-blue" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">Partnership Guide</p>
                <p className="text-xs text-gray-600">PDF • 1.8 MB</p>
              </div>
              <Download className="text-undp-blue group-hover:scale-110 transition-transform" size={18} />
            </a>
          </div>
        </section>

        {/* Contact Preview */}
        <section className="card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <MapPin className="text-undp-blue" size={24} />
                <h3 className="font-header text-lg font-bold text-undp-dark-blue">Location</h3>
              </div>
              <p className="text-text-dark text-sm">
                UNDP Bangladesh Country Office
              </p>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Mail className="text-undp-blue" size={24} />
                <h3 className="font-header text-lg font-bold text-undp-dark-blue">Email</h3>
              </div>
              <a href="mailto:info.bd@undp.org" className="text-text-dark text-sm hover:text-undp-blue transition-colors">
                info.bd@undp.org
              </a>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Phone className="text-undp-blue" size={24} />
                <h3 className="font-header text-lg font-bold text-undp-dark-blue">Phone</h3>
              </div>
              <p className="text-text-dark text-sm">+880 2 5566 7777</p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <Link href="/about/contact" className="btn-primary inline-flex items-center">
              Full Contact Information
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
