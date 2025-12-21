'use client'

import Link from 'next/link'
import { ArrowLeft, Network as SitemapIcon, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'

const siteStructure = [
  {
    title: 'Home',
    href: '/',
    description: 'Main landing page with mission, highlights, and quick links',
  },
  {
    title: 'About DAI',
    href: '/about',
    description: 'Learn about DAI',
    children: [
      { title: 'Who We Are', href: '/about/who-we-are' },
      { title: 'Why DAI', href: '/about/why-dia' },
      { title: 'For Whom', href: '/about/for-whom' },
      { title: 'How We Work', href: '/about/how-we-work' },
      { title: 'Team & Expertise', href: '/about/team' },
      { title: 'Contact', href: '/about/contact' },
    ],
  },
  {
    title: 'Services & Products',
    href: '/services',
    description: 'Explore our services and reusable products',
  },
  {
    title: 'Portfolio',
    href: '/portfolio',
    description: 'View projects and technical assets',
  },
  {
    title: 'Achievements',
    href: '/achievements',
    description: 'Awards, milestones, and impact stories',
  },
  {
    title: 'Media & Events',
    href: '/media-events',
    description: 'Events, news, and media gallery',
  },
  {
    title: 'Learning',
    href: '/learning',
    description: 'Courses, programs, and capacity development resources',
  },
  {
    title: 'Partners',
    href: '/partners',
    description: 'Our partners and collaboration modalities',
  },
  {
    title: 'Innovation Pipeline',
    href: '/pipeline',
    description: 'Submit ideas and track innovation lifecycle',
  },
  {
    title: 'Missions',
    href: '/missions',
    description: 'Upcoming field missions and activities',
  },
  {
    title: 'Request Support',
    href: '/request-support',
    description: 'Submit a service request',
  },
  {
    title: 'Login',
    href: '/login',
    description: 'Access the secure portal',
  },
]

export default function Sitemap() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <SitemapIcon className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold">
              <span className="gradient-text">Sitemap</span>
            </h1>
          </div>

          <div className="card-modern space-y-6">
            <p className="text-text-dark leading-relaxed">
              Find all pages and sections of the UNDP Digital & AI Hub website organized by category.
            </p>

            <div className="space-y-6">
              {siteStructure.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="border-b border-gray-200 pb-6 last:border-0"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <Link
                        href={item.href}
                        className="font-header text-lg font-bold text-undp-dark-blue hover:text-undp-blue transition-colors inline-flex items-center"
                      >
                        {item.title}
                        <ExternalLink className="ml-2" size={14} />
                      </Link>
                      <p className="text-sm text-text-dark mt-1">{item.description}</p>
                    </div>
                  </div>
                  {item.children && (
                    <div className="mt-4 ml-4 space-y-2">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block text-sm text-undp-blue hover:text-undp-dark-blue transition-colors"
                        >
                          → {child.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            <section className="pt-6 border-t border-gray-200">
              <h2 className="font-header text-lg font-bold text-undp-dark-blue mb-4">
                Legal & Information Pages
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/privacy" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                  Privacy Policy
                </Link>
                <Link href="/terms" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                  Terms of Use
                </Link>
                <Link href="/accessibility" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                  Accessibility
                </Link>
                <Link href="/sitemap" className="text-sm text-undp-blue hover:text-undp-dark-blue">
                  Sitemap
                </Link>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

