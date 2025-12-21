'use client'

import Link from 'next/link'
import { ArrowLeft, Activity, Calendar, Clock, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

const activities = [
  {
    id: '1',
    type: 'Course Completion',
    title: 'AI Fundamentals for Development',
    date: '2024-12-15',
    status: 'completed',
    description: 'Completed the AI Fundamentals course',
  },
  {
    id: '2',
    type: 'Resource Download',
    title: 'Responsible AI Framework',
    date: '2024-12-10',
    status: 'completed',
    description: 'Downloaded framework document',
  },
  {
    id: '3',
    type: 'Assignment Update',
    title: 'LGI Digital Transformation',
    date: '2024-12-08',
    status: 'completed',
    description: 'Submitted progress update',
  },
  {
    id: '4',
    type: 'Event Registration',
    title: 'Digital Transformation Bootcamp',
    date: '2024-12-05',
    status: 'upcoming',
    description: 'Registered for upcoming bootcamp',
  },
]

export default function Activities() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-8">
            <Activity className="text-undp-blue" size={32} />
            <h1 className="font-header text-3xl font-extrabold text-undp-dark-blue">
              My Activities
            </h1>
          </div>

          <div className="card-modern space-y-4">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg border border-gray-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        activity.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {activity.type}
                      </span>
                      <span className="text-xs text-gray-600">
                        {format(new Date(activity.date), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <h3 className="font-semibold text-text-dark mb-1">{activity.title}</h3>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                  </div>
                  {activity.status === 'completed' && (
                    <CheckCircle className="text-green-600" size={20} />
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {activities.length === 0 && (
            <div className="card-modern text-center py-12">
              <Activity className="text-gray-400 mx-auto mb-4" size={48} />
              <p className="text-text-dark">No activities yet</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

