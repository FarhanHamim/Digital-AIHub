'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, Activity, Calendar, Clock, CheckCircle, Download, FileText, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'
import { getActivities, type Activity as ActivityType } from '@/lib/userActivity'

export default function Activities() {
  const [activities, setActivities] = useState<ActivityType[]>([])

  useEffect(() => {
    loadActivities()

    // Listen for activity updates
    const handleActivityUpdate = () => {
      loadActivities()
    }
    
    window.addEventListener('activityUpdated', handleActivityUpdate)

    return () => {
      window.removeEventListener('activityUpdated', handleActivityUpdate)
    }
  }, [])

  const loadActivities = () => {
    const allActivities = getActivities()
    setActivities(allActivities)
  }

  const getActivityIcon = (type: ActivityType['type']) => {
    switch (type) {
      case 'Download':
        return Download
      case 'View':
        return FileText
      case 'Registered':
        return Calendar
      case 'Submitted':
        return CheckCircle
      case 'Saved':
        return BookOpen
      case 'Completed':
        return CheckCircle
      case 'Assignment Update':
        return FileText
      default:
        return Activity
    }
  }

  const getActivityStatus = (type: ActivityType['type']) => {
    switch (type) {
      case 'Completed':
      case 'Download':
      case 'Submitted':
      case 'Assignment Update':
        return 'completed'
      case 'Registered':
        return 'upcoming'
      default:
        return 'completed'
    }
  }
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

          {activities.length > 0 ? (
            <div className="card-modern space-y-4">
              {activities.map((activity, index) => {
                const IconComponent = getActivityIcon(activity.type)
                const status = getActivityStatus(activity.type)
                return (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg border border-gray-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <IconComponent className="text-undp-blue" size={20} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-semibold ${
                              status === 'completed' 
                                ? 'bg-green-100 text-green-700' 
                                : 'bg-blue-100 text-blue-700'
                            }`}>
                              {activity.type}
                            </span>
                            <span className="text-xs text-gray-600">
                              {format(new Date(activity.date), 'MMM d, yyyy')}
                            </span>
                          </div>
                          <h3 className="font-semibold text-text-dark mb-1">{activity.item}</h3>
                          {activity.metadata && Object.keys(activity.metadata).length > 0 && (
                            <p className="text-sm text-gray-600">
                              {activity.metadata.resourceType && `${activity.metadata.resourceType} • `}
                              {format(new Date(activity.date), 'h:mm a')}
                            </p>
                          )}
                        </div>
                      </div>
                      {status === 'completed' && (
                        <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
                      )}
                    </div>
                  </motion.div>
                )
              })}
            </div>
          ) : (
            <div className="card-modern text-center py-12">
              <Activity className="text-gray-400 mx-auto mb-4" size={48} />
              <p className="text-text-dark mb-2">No activities yet</p>
              <p className="text-sm text-gray-600 mb-4">Your activities will appear here when you start using the platform</p>
              <Link href="/learning" className="btn-primary inline-block">
                Browse Resources
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

