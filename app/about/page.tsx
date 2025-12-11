'use client'

import { teamMembers } from '@/data/team'
import { roadmap } from '@/data/roadmap'
import { Users, Briefcase, Award, Calendar } from 'lucide-react'
import { motion } from 'framer-motion'

const categoryIcons: Record<string, any> = {
  'Core Team': Users,
  'Project Representative': Briefcase,
  'Expert Pool': Award,
}

export default function About() {
  const coreTeam = teamMembers.filter(m => m.category === 'Core Team')
  const projectReps = teamMembers.filter(m => m.category === 'Project Representative')
  const expertPool = teamMembers.filter(m => m.category === 'Expert Pool')

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-white via-bg-light to-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">About Us</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            The UNDP Digital & AI Hub is embedded within existing programs, not a standalone unit. 
            We work collaboratively across portfolios to enable digital innovation and responsible AI adoption.
          </p>
        </motion.div>

        {/* Team Structure */}
        <section className="mb-20">
          <h2 className="font-header text-3xl font-bold text-undp-dark-blue mb-8 text-center">
            Team Structure
          </h2>
          
          <div className="space-y-12">
            {/* Core Team */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Users className="text-undp-blue" size={28} />
                <h3 className="font-header text-2xl font-semibold text-undp-dark-blue">
                  Core Team
                </h3>
              </div>
              <p className="text-text-dark mb-6 ml-11">
                Strategic and operational leads driving the Hub's vision and day-to-day operations.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-11">
                {coreTeam.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ y: -5 }}
                    className="card-glass group"
                  >
                    <h4 className="font-bold text-lg text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">{member.name}</h4>
                    <p className="text-sm text-text-dark mb-3">{member.role}</p>
                    {member.expertise && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {member.expertise.map((exp, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-semibold bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-3 py-1.5 rounded-lg"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Project Representatives */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Briefcase className="text-undp-blue" size={28} />
                <h3 className="font-header text-2xl font-semibold text-undp-dark-blue">
                  Project Representatives
                </h3>
              </div>
              <p className="text-text-dark mb-6 ml-11">
                Digital Hub Liaisons nominated by projects to facilitate cross-portfolio collaboration.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-11">
                {projectReps.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ y: -5 }}
                    className="card-glass group"
                  >
                    <h4 className="font-bold text-lg text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">{member.name}</h4>
                    <p className="text-sm text-text-dark mb-2">{member.role}</p>
                    {member.department && (
                      <p className="text-xs font-semibold text-undp-blue mt-3 bg-undp-blue/10 px-3 py-1.5 rounded-lg inline-block">{member.department}</p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Expert Pool */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <Award className="text-undp-blue" size={28} />
                <h3 className="font-header text-2xl font-semibold text-undp-dark-blue">
                  Expert Pool
                </h3>
              </div>
              <p className="text-text-dark mb-6 ml-11">
                External vetted roster of specialists providing specialized support and expertise.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ml-11">
                {expertPool.map((member) => (
                  <motion.div
                    key={member.id}
                    whileHover={{ y: -5 }}
                    className="card-glass group"
                  >
                    <h4 className="font-bold text-lg text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">{member.name}</h4>
                    <p className="text-sm text-text-dark mb-3">{member.role}</p>
                    {member.expertise && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {member.expertise.map((exp, idx) => (
                          <span
                            key={idx}
                            className="text-xs font-semibold bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-3 py-1.5 rounded-lg"
                          >
                            {exp}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Roadmap Timeline */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8 justify-center">
            <Calendar className="text-undp-blue" size={28} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Roadmap Timeline
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-undp-blue transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {roadmap.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-undp-blue rounded-full border-4 border-white transform md:-translate-x-1/2 z-10"></div>

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-5/12 ${
                      index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="card-modern group"
                    >
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="text-3xl font-extrabold gradient-text">{item.year}</span>
                        <span className="text-sm font-bold text-white bg-gradient-to-r from-undp-blue to-undp-dark-blue px-4 py-2 rounded-xl shadow-lg">
                          {item.phase}
                        </span>
                      </div>
                      <ul className="space-y-3">
                        {item.initiatives.map((initiative, idx) => (
                          <li key={idx} className="flex items-start space-x-3 text-sm text-text-dark">
                            <span className="text-undp-blue mt-1 text-lg">•</span>
                            <span className="leading-relaxed">{initiative}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

