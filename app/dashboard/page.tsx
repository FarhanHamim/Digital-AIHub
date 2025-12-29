'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  User, 
  Calendar, 
  FileText, 
  Download, 
  Clock, 
  CheckCircle, 
  TrendingUp,
  BookOpen,
  Code,
  Building2,
  Mail,
  Phone,
  MapPin,
  Edit,
  Settings,
  Briefcase
} from 'lucide-react'
import Link from 'next/link'
import { getActivities, getSavedResources, getStats, type Activity } from '@/lib/userActivity'
import { format } from 'date-fns'
import { X } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

// Map activity types to icons and colors
const getActivityIcon = (type: Activity['type']) => {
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
      return FileText
  }
}

const getActivityColor = (type: Activity['type']) => {
  switch (type) {
    case 'Download':
      return 'text-undp-blue'
    case 'View':
      return 'text-green-600'
    case 'Registered':
      return 'text-purple-600'
    case 'Submitted':
      return 'text-undp-blue'
    case 'Saved':
      return 'text-blue-600'
    case 'Completed':
      return 'text-green-600'
    case 'Assignment Update':
      return 'text-orange-600'
    default:
      return 'text-gray-600'
  }
}

export default function Dashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'activities' | 'resources'>('overview')
  const [userData, setUserData] = useState({
    name: 'John Doe',
    email: 'john.doe@undp.org',
    organization: 'UNDP Bangladesh',
    phone: '+880 1234 567890',
  })
  const [activities, setActivities] = useState<Activity[]>([])
  const [savedResources, setSavedResources] = useState(getSavedResources())
  const [stats, setStats] = useState(getStats())
  const [selectedStatType, setSelectedStatType] = useState<string | null>(null)

  // Load user data and activities
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
      return
    }

    // Load user data from localStorage
    const storedUserData = localStorage.getItem('userData')
    if (storedUserData) {
      try {
        const parsed = JSON.parse(storedUserData)
        setUserData({
          name: parsed.name || 'John Doe',
          email: parsed.email || 'john.doe@undp.org',
          organization: parsed.organization || 'UNDP Bangladesh',
          phone: parsed.phone || '+880 1234 567890',
        })
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }

    // Load activities and resources
    loadData()

    // Listen for activity updates
    const handleActivityUpdate = () => {
      loadData()
    }
    
    window.addEventListener('activityUpdated', handleActivityUpdate)
    window.addEventListener('savedResourcesUpdated', handleActivityUpdate)

    return () => {
      window.removeEventListener('activityUpdated', handleActivityUpdate)
      window.removeEventListener('savedResourcesUpdated', handleActivityUpdate)
    }
  }, [router])

  const loadData = () => {
    const allActivities = getActivities()
    const recentActivities = allActivities.slice(0, 4) // Get 4 most recent
    setActivities(recentActivities)
    setSavedResources(getSavedResources())
    setStats(getStats())
  }

  // Prepare quick stats with real data
  const quickStats = [
    {
      label: 'Resources Downloaded',
      value: stats.downloads.total.toString(),
      icon: Download,
      color: 'from-undp-blue to-undp-dark-blue',
      change: stats.downloads.changeText,
      activityType: 'Download' as Activity['type'],
    },
    {
      label: 'Projects Viewed',
      value: stats.views.total.toString(),
      icon: FileText,
      color: 'from-green-500 to-green-600',
      change: stats.views.changeText,
      activityType: 'View' as Activity['type'],
    },
    {
      label: 'Events Attended',
      value: stats.registrations.total.toString(),
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      change: stats.registrations.changeText,
      activityType: 'Registered' as Activity['type'],
    },
    {
      label: 'Support Requests',
      value: stats.supportRequests.total.toString(),
      icon: CheckCircle,
      color: 'from-orange-500 to-orange-600',
      change: stats.supportRequests.changeText,
      activityType: 'Submitted' as Activity['type'],
    },
  ]

  // Get filtered activities for selected stat type
  const getFilteredActivities = () => {
    if (!selectedStatType) return []
    const allActivities = getActivities()
    return allActivities.filter(a => a.type === selectedStatType)
  }

  const filteredActivities = getFilteredActivities()
  const selectedStat = quickStats.find(s => s.activityType === selectedStatType)
  
  // For "Resources Downloaded", show saved resources instead
  const showSavedResources = selectedStatType === 'Download'

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <div>
              <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2">
                <span className="gradient-text">Dashboard</span>
              </h1>
              <p className="text-base sm:text-lg text-text-dark">
                Welcome back! Here's your activity overview
              </p>
            </div>
            <div className="flex gap-3">
              <Link
                href="/dashboard/edit-profile"
                className="btn-secondary inline-flex items-center space-x-2"
              >
                <Edit size={18} />
                <span className="hidden sm:inline">Edit Profile</span>
              </Link>
              <Link
                href="/dashboard/settings"
                className="btn-secondary inline-flex items-center space-x-2"
              >
                <Settings size={18} />
                <span className="hidden sm:inline">Settings</span>
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-2 border-b border-gray-200">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'activities', label: 'Recent Activities' },
              { id: 'resources', label: 'Saved Resources' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 sm:px-6 py-3 font-semibold text-sm sm:text-base transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-undp-blue text-undp-blue'
                    : 'border-transparent text-text-dark hover:text-undp-blue'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* User Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card-modern"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-undp-blue to-undp-dark-blue rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <User className="text-white" size={40} />
                </div>
                <div className="flex-1">
                  <h2 className="font-header text-2xl sm:text-3xl font-bold text-undp-dark-blue mb-2">
                    {userData.name}
                  </h2>
                  <p className="text-text-dark mb-4">
                    Senior Digital Innovation Specialist
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center space-x-2 text-sm text-text-dark">
                      <Building2 size={16} className="text-undp-blue" />
                      <span>{userData.organization}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-text-dark">
                      <Mail size={16} className="text-undp-blue" />
                      <span>{userData.email}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-text-dark">
                      <Phone size={16} className="text-undp-blue" />
                      <span>{userData.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {quickStats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    className="card-glass cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => {
                      if (parseInt(stat.value) > 0) {
                        setSelectedStatType(stat.activityType)
                      }
                    }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <IconComponent className="text-white" size={24} />
                      </div>
                      <TrendingUp className="text-gray-400" size={20} />
                    </div>
                    <h3 className="text-3xl font-bold text-undp-dark-blue mb-1 hover:text-undp-blue transition-colors">
                      {stat.value}
                    </h3>
                    <p className="text-sm text-text-dark mb-2">{stat.label}</p>
                    <p className="text-xs text-green-600 font-semibold">{stat.change}</p>
                    {parseInt(stat.value) > 0 && (
                      <p className="text-xs text-undp-blue mt-2 font-medium">Click to view details →</p>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Recent Activities & Saved Resources */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="card-modern"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-header text-xl font-bold text-undp-dark-blue">
                    Recent Activities
                  </h3>
                  <Link
                    href="/dashboard/activities"
                    className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {activities.length > 0 ? (
                    activities.map((activity, index) => {
                      const IconComponent = getActivityIcon(activity.type)
                      const color = getActivityColor(activity.type)
                      return (
                        <div
                          key={activity.id}
                          className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className={`w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <IconComponent className={color} size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-text-dark truncate">
                              {activity.item}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <span className="text-xs text-gray-500">{activity.type}</span>
                              <span className="text-xs text-gray-400">•</span>
                              <span className="text-xs text-gray-500">{format(new Date(activity.date), 'MMM d, yyyy')}</span>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">No recent activities yet</p>
                      <p className="text-xs mt-1">Your activities will appear here</p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Saved Resources */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="card-modern"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-header text-xl font-bold text-undp-dark-blue">
                    Saved Resources
                  </h3>
                  <Link
                    href="/dashboard/resources"
                    className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue"
                  >
                    View All
                  </Link>
                </div>
                <div className="space-y-4">
                  {savedResources.length > 0 ? (
                    savedResources.slice(0, 3).map((resource) => (
                      <div
                        key={resource.id}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-3 flex-1 min-w-0">
                          <BookOpen className="text-undp-blue flex-shrink-0" size={20} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-text-dark truncate">
                              {resource.title}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {resource.type} • Saved {format(new Date(resource.savedDate), 'MMM d, yyyy')}
                            </p>
                          </div>
                        </div>
                        <Link
                          href={`/learning#${resource.id}`}
                          className="text-undp-blue hover:text-undp-dark-blue ml-2"
                        >
                          <FileText size={18} />
                        </Link>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p className="text-sm">No saved resources yet</p>
                      <p className="text-xs mt-1">Download resources to save them here</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="card-modern"
            >
              <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-6">
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                <Link
                  href="/learning"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <BookOpen className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">Browse Resources</span>
                </Link>
                <Link
                  href="/dashboard/assignments"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <Briefcase className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">My Assignments</span>
                </Link>
                <Link
                  href="/request-support"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <CheckCircle className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">Request Support</span>
                </Link>
                <Link
                  href="/portfolio"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <Code className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">View Portfolio</span>
                </Link>
                <Link
                  href="/media-events"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <Calendar className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">View Events</span>
                </Link>
                <Link
                  href="/dashboard/management"
                  className="flex flex-col items-center p-4 rounded-xl bg-gradient-to-br from-undp-blue/10 to-undp-dark-blue/10 hover:from-undp-blue/20 hover:to-undp-dark-blue/20 transition-all group"
                >
                  <TrendingUp className="text-undp-blue mb-2 group-hover:scale-110 transition-transform" size={24} />
                  <span className="text-sm font-semibold text-text-dark text-center">Management View</span>
                </Link>
              </div>
            </motion.div>
          </div>
        )}

        {/* Activities Tab */}
        {activeTab === 'activities' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="card-modern"
          >
            <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              All Activities
            </h3>
            <div className="space-y-4">
              {activities.length > 0 ? (
                activities.map((activity) => {
                  const IconComponent = getActivityIcon(activity.type)
                  const color = getActivityColor(activity.type)
                  return (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-4 p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all"
                    >
                      <div className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                        <IconComponent className={color} size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-base font-semibold text-text-dark mb-1">
                          {activity.item}
                        </p>
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <span>{activity.type}</span>
                          <span>•</span>
                          <span>{format(new Date(activity.date), 'MMM d, yyyy')}</span>
                        </div>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="mx-auto mb-4 text-gray-400" size={48} />
                  <p className="text-text-dark">No activities yet</p>
                  <p className="text-sm mt-1">Your activities will appear here when you start using the platform</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="card-modern"
          >
            <h3 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              Saved Resources
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedResources.length > 0 ? (
                savedResources.map((resource) => (
                  <div
                    key={resource.id}
                    className="p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <BookOpen className="text-undp-blue" size={24} />
                      <span className="text-xs font-semibold text-undp-blue bg-undp-blue/10 px-2 py-1 rounded">
                        {resource.type}
                      </span>
                    </div>
                    <h4 className="font-semibold text-text-dark mb-2">{resource.title}</h4>
                    <p className="text-xs text-gray-500 mb-3">Saved {format(new Date(resource.savedDate), 'MMM d, yyyy')}</p>
                    <Link
                      href={`/learning#${resource.id}`}
                      className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center space-x-1"
                    >
                      <span>View Resource</span>
                      <FileText size={14} />
                    </Link>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-12 text-gray-500">
                  <BookOpen className="mx-auto mb-4 text-gray-400" size={48} />
                  <p className="text-text-dark">No saved resources yet</p>
                  <p className="text-sm mt-1">Download resources to save them here</p>
                  <Link href="/learning" className="btn-primary mt-4 inline-block">
                    Browse Resources
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Activity Detail Modal */}
        <AnimatePresence>
          {selectedStatType && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
                onClick={() => setSelectedStatType(null)}
              />
              
              {/* Modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-3xl max-h-[90vh] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {selectedStat && (
                      <>
                        <div className={`w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center`}>
                          {(() => {
                            const IconComponent = selectedStat.icon
                            return <IconComponent className="text-white" size={24} />
                          })()}
                        </div>
                        <div>
                          <h2 className="font-header text-2xl font-bold">{selectedStat.label}</h2>
                          <p className="text-sm text-white/80">
                            {showSavedResources 
                              ? `${savedResources.length} ${savedResources.length === 1 ? 'resource' : 'resources'}`
                              : `${filteredActivities.length} ${filteredActivities.length === 1 ? 'item' : 'items'}`
                            }
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                  <button
                    onClick={() => setSelectedStatType(null)}
                    className="w-10 h-10 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  {showSavedResources ? (
                    // Show saved resources for Downloads
                    savedResources.length > 0 ? (
                      <div className="space-y-4">
                        {savedResources.map((resource) => (
                          <motion.div
                            key={resource.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all"
                          >
                            <div className="flex items-start space-x-4">
                              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <BookOpen className="text-undp-blue" size={24} />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center space-x-2 mb-2">
                                  <span className="text-xs px-2 py-1 bg-undp-blue/10 text-undp-blue rounded">
                                    {resource.type}
                                  </span>
                                  {resource.format && (
                                    <span className="text-xs text-gray-500">{resource.format}</span>
                                  )}
                                </div>
                                <p className="font-semibold text-text-dark mb-1">
                                  {resource.title}
                                </p>
                                <div className="flex items-center space-x-3 text-sm text-gray-500">
                                  <span>Downloaded</span>
                                  <span>•</span>
                                  <span>{format(new Date(resource.savedDate), 'MMM d, yyyy')}</span>
                                </div>
                                {resource.downloadUrl && (
                                  <Link
                                    href={resource.downloadUrl}
                                    download
                                    className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue inline-flex items-center mt-2"
                                  >
                                    <Download className="mr-1" size={14} />
                                    Download Again
                                  </Link>
                                )}
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Download className="text-gray-400" size={32} />
                        </div>
                        <p className="text-text-dark font-semibold mb-2">No resources downloaded yet</p>
                        <p className="text-sm text-gray-600 mb-4">Download resources to see them here</p>
                        <Link href="/learning" className="btn-primary inline-block">
                          Browse Resources
                        </Link>
                      </div>
                    )
                  ) : (
                    // Show activities for other stat types
                    filteredActivities.length > 0 ? (
                      <div className="space-y-4">
                        {filteredActivities.map((activity) => {
                          const IconComponent = getActivityIcon(activity.type)
                          const color = getActivityColor(activity.type)
                          return (
                            <motion.div
                              key={activity.id}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              className="p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all"
                            >
                              <div className="flex items-start space-x-4">
                                <div className={`w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                                  <IconComponent className={color} size={24} />
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-text-dark mb-1">
                                    {activity.item}
                                  </p>
                                  <div className="flex items-center space-x-3 text-sm text-gray-500">
                                    <span>{activity.type}</span>
                                    <span>•</span>
                                    <span>{format(new Date(activity.date), 'MMM d, yyyy')}</span>
                                    <span>•</span>
                                    <span>{format(new Date(activity.date), 'h:mm a')}</span>
                                  </div>
                                  {activity.metadata && activity.metadata.resourceType && (
                                    <p className="text-xs text-gray-400 mt-2">
                                      Type: {activity.metadata.resourceType}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          {selectedStat && (() => {
                            const IconComponent = selectedStat.icon
                            return <IconComponent className="text-gray-400" size={32} />
                          })()}
                        </div>
                        <p className="text-text-dark font-semibold mb-2">No {selectedStat?.label.toLowerCase()} yet</p>
                        <p className="text-sm text-gray-600">Your {selectedStat?.label.toLowerCase()} will appear here</p>
                      </div>
                    )
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

