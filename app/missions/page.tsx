'use client'

import Link from 'next/link'
import { missions } from '@/data/missions'
import { MapPin, Calendar, Users, ArrowRight, Mail, ExternalLink, Clock } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

export default function Missions() {
  const upcomingMissions = missions.filter(m => m.status === 'upcoming')
  const ongoingMissions = missions.filter(m => m.status === 'ongoing')
  const completedMissions = missions.filter(m => m.status === 'completed')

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
            <span className="gradient-text">Upcoming Missions</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Field missions, workshops, and engagement activities across Bangladesh.
          </p>
        </motion.div>

        {/* Upcoming Missions */}
        {upcomingMissions.length > 0 && (
          <section className="mb-20">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8">
              Upcoming Missions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingMissions.map((mission, index) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      Upcoming
                    </span>
                    {mission.location && (
                      <div className="flex items-center space-x-1 text-xs text-gray-600">
                        <MapPin size={12} />
                        <span>{mission.location}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                    {mission.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-4">{mission.objective}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-text-dark">
                      <Calendar size={14} />
                      <span>
                        {format(new Date(mission.startDate), 'MMM d')}
                        {mission.endDate && ` - ${format(new Date(mission.endDate), 'MMM d, yyyy')}`}
                      </span>
                    </div>
                    {mission.partners.length > 0 && (
                      <div className="flex items-start space-x-2 text-sm text-text-dark">
                        <Users size={14} className="mt-0.5" />
                        <div>
                          <span className="font-semibold">Partners: </span>
                          <span>{mission.partners.join(', ')}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-3">
                    {mission.registrationUrl && (
                      <a
                        href={mission.registrationUrl}
                        className="btn-primary text-sm py-2 px-4 inline-flex items-center"
                      >
                        Register
                        <ExternalLink className="ml-1" size={14} />
                      </a>
                    )}
                    {mission.contactEmail && (
                      <a
                        href={`mailto:${mission.contactEmail}`}
                        className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center"
                      >
                        <Mail size={14} className="mr-1" />
                        Contact
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Ongoing Missions */}
        {ongoingMissions.length > 0 && (
          <section className="mb-20">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8">
              Ongoing Missions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ongoingMissions.map((mission, index) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card-modern bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 border-undp-blue/30"
                >
                  <div className="flex items-center space-x-2 mb-4">
                    <Clock className="text-undp-blue" size={20} />
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      Ongoing
                    </span>
                  </div>
                  <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3">
                    {mission.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-4">{mission.objective}</p>
                  {mission.location && (
                    <div className="flex items-center space-x-2 text-sm text-text-dark">
                      <MapPin size={14} />
                      <span>{mission.location}</span>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Completed Missions */}
        {completedMissions.length > 0 && (
          <section>
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8">
              Completed Missions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedMissions.map((mission, index) => (
                <motion.div
                  key={mission.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card-modern opacity-75"
                >
                  <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-semibold mb-4 inline-block">
                    Completed
                  </span>
                  <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                    {mission.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-3">{mission.objective}</p>
                  <div className="text-xs text-gray-600">
                    {format(new Date(mission.startDate), 'MMM yyyy')}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Request to Join */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 card-modern bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30 text-center"
        >
          <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
            Interested in Joining a Mission?
          </h3>
          <p className="text-text-dark mb-6 max-w-2xl mx-auto">
            Request to join or collaborate on upcoming missions. Contact us to learn more about participation opportunities.
          </p>
          <Link href="/request-support" className="btn-primary inline-flex items-center">
            Request to Join / Collaborate
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

