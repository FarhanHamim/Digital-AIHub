'use client'

import { achievements, metrics } from '@/data/achievements'
import { Award, Target, BookOpen, TrendingUp, Trophy, Calendar, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const iconMap: Record<string, any> = {
  award: Trophy,
  milestone: Target,
  publication: BookOpen,
  impact: TrendingUp,
}

export default function Achievements() {
  const awards = achievements.filter(a => a.type === 'award')
  const milestones = achievements.filter(a => a.type === 'milestone')
  const publications = achievements.filter(a => a.type === 'publication')
  const impacts = achievements.filter(a => a.type === 'impact')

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
            <span className="gradient-text">Achievements</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Recognizing our impact, milestones, and contributions to digital innovation in Bangladesh.
          </p>
        </motion.div>

        {/* Metrics Dashboard */}
        <section className="mb-20">
          <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-8 text-center">
            Impact Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(metrics).map(([key, value], index) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="card-modern text-center"
              >
                <div className="text-3xl md:text-4xl font-extrabold gradient-text mb-2">
                  {value}+
                </div>
                <div className="text-xs md:text-sm text-text-dark capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Awards */}
        {awards.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center space-x-3 mb-8">
              <Award className="text-undp-blue" size={32} />
              <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                Awards & Recognition
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {awards.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center flex-shrink-0">
                      <Trophy className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-text-dark mb-3">{achievement.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} />
                          <span>{format(new Date(achievement.date), 'MMM yyyy')}</span>
                        </div>
                        {achievement.category && (
                          <span className="px-2 py-1 bg-undp-blue/10 text-undp-blue rounded text-xs">
                            {achievement.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Milestones */}
        {milestones.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center space-x-3 mb-8">
              <Target className="text-undp-blue" size={32} />
              <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                Key Milestones
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {milestones.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-lg flex items-center justify-center mb-4">
                    <Target className="text-undp-blue" size={20} />
                  </div>
                  <h3 className="font-header text-lg font-bold text-undp-dark-blue mb-2">
                    {achievement.title}
                  </h3>
                  <p className="text-text-dark text-sm mb-3">{achievement.description}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-600">
                    <Calendar size={12} />
                    <span>{format(new Date(achievement.date), 'MMM yyyy')}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Impact Stories */}
        {impacts.length > 0 && (
          <section className="mb-20">
            <div className="flex items-center space-x-3 mb-8">
              <TrendingUp className="text-undp-blue" size={32} />
              <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                Impact Stories
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {impacts.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 border-undp-blue/30"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-text-dark">{achievement.description}</p>
                      <div className="mt-3 flex items-center space-x-2 text-sm text-gray-600">
                        <Calendar size={12} />
                        <span>{format(new Date(achievement.date), 'MMM yyyy')}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Publications */}
        {publications.length > 0 && (
          <section>
            <div className="flex items-center space-x-3 mb-8">
              <BookOpen className="text-undp-blue" size={32} />
              <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
                Publications & Knowledge Products
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publications.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="card-modern"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <BookOpen className="text-undp-blue" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-text-dark mb-3">{achievement.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Calendar size={12} />
                          <span>{format(new Date(achievement.date), 'MMM yyyy')}</span>
                        </div>
                        {achievement.link && (
                          <a
                            href={achievement.link}
                            className="text-undp-blue hover:text-undp-dark-blue inline-flex items-center space-x-1 text-sm font-semibold"
                          >
                            <span>Read more</span>
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

