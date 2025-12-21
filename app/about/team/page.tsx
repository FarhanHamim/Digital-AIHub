'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { teamMembers } from '@/data/team'
import { Users, Briefcase, Award } from 'lucide-react'
import { motion } from 'framer-motion'

const categoryIcons: Record<string, any> = {
  'Core Team': Users,
  'Project Representative': Briefcase,
  'Expert Pool': Award,
}

export default function Team() {
  const coreTeam = teamMembers.filter(m => m.category === 'Core Team')
  const projectReps = teamMembers.filter(m => m.category === 'Project Representative')
  const expertPool = teamMembers.filter(m => m.category === 'Expert Pool')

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
          className="text-center mb-16"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Team & Expertise</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Meet the team driving digital innovation and responsible AI adoption in Bangladesh.
          </p>
        </motion.div>

        {/* Core Team */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Users className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Core Team
            </h2>
          </div>
          <p className="text-text-dark mb-6">
            Strategic and operational leads driving the Hub's vision and day-to-day operations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreTeam.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
        </section>

        {/* Project Representatives */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Briefcase className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Project Representatives
            </h2>
          </div>
          <p className="text-text-dark mb-6">
            Digital Hub Liaisons nominated by projects to facilitate cross-portfolio collaboration.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectReps.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
        </section>

        {/* Expert Pool */}
        <section>
          <div className="flex items-center space-x-3 mb-8">
            <Award className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Expert Pool
            </h2>
          </div>
          <p className="text-text-dark mb-6">
            External vetted roster of specialists providing specialized support and expertise.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertPool.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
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
        </section>
      </div>
    </div>
  )
}

