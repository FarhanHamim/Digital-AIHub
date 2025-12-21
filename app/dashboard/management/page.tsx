'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, TrendingUp, Users, Briefcase, Clock, CheckCircle, AlertCircle, Target, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

// Mock data - replace with API calls
const portfolioHealth = {
  totalAssignments: 24,
  active: 18,
  completed: 5,
  onHold: 1,
  completionRate: 75,
}

const statusDistribution = [
  { status: 'In Progress', count: 12, color: 'bg-blue-500' },
  { status: 'Planning', count: 6, color: 'bg-yellow-500' },
  { status: 'Completed', count: 5, color: 'bg-green-500' },
  { status: 'On Hold', count: 1, color: 'bg-gray-500' },
]

const upcomingDeadlines = [
  { id: '1', title: 'LGI Digital Transformation - Pilot Phase', dueDate: '2024-12-20', daysLeft: 5, priority: 'high' },
  { id: '2', title: 'AI Readiness Assessment - DGHS', dueDate: '2024-12-25', daysLeft: 10, priority: 'medium' },
  { id: '3', title: 'DNCC Innovation Lab - Phase 2', dueDate: '2025-01-05', daysLeft: 21, priority: 'medium' },
]

const strategicOutcomes = [
  { metric: 'Initiatives Supported', value: 100, target: 120, progress: 83 },
  { metric: 'Ministries/LGIs Supported', value: 50, target: 60, progress: 83 },
  { metric: 'AI Pilots Launched', value: 30, target: 40, progress: 75 },
  { metric: 'Training Participants', value: 500, target: 600, progress: 83 },
]

export default function ManagementDashboard() {
  const router = useRouter()
  const [userRole, setUserRole] = useState<string>('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
      return
    }

    // Check user role - in real app, get from API
    const storedUserData = localStorage.getItem('userData')
    if (storedUserData) {
      try {
        const parsed = JSON.parse(storedUserData)
        setUserRole(parsed.role || 'user')
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [router])

  // Only allow management/admin roles
  if (userRole && !['management', 'admin'].includes(userRole)) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h1 className="font-header text-2xl font-bold text-undp-dark-blue mb-4">
            Access Restricted
          </h1>
          <p className="text-text-dark mb-6">
            This page is only accessible to UNDP Management and Administrators.
          </p>
          <Link href="/dashboard" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        <Link href="/dashboard" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="font-header text-3xl sm:text-4xl font-extrabold mb-2">
              <span className="gradient-text">Management Dashboard</span>
            </h1>
            <p className="text-text-dark">
              Portfolio health, strategic outcomes, and key highlights for UNDP Management
            </p>
          </div>

          {/* Portfolio Health */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <BarChart3 className="text-undp-blue" size={28} />
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                Portfolio Health
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <div className="text-3xl font-bold text-blue-700 mb-1">{portfolioHealth.totalAssignments}</div>
                <div className="text-sm text-blue-600">Total Assignments</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <div className="text-3xl font-bold text-green-700 mb-1">{portfolioHealth.active}</div>
                <div className="text-sm text-green-600">Active</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <div className="text-3xl font-bold text-purple-700 mb-1">{portfolioHealth.completed}</div>
                <div className="text-sm text-purple-600">Completed</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl">
                <div className="text-3xl font-bold text-gray-700 mb-1">{portfolioHealth.completionRate}%</div>
                <div className="text-sm text-gray-600">Completion Rate</div>
              </div>
            </div>

            {/* Status Distribution */}
            <div>
              <h3 className="font-semibold text-text-dark mb-4">Status Distribution</h3>
              <div className="space-y-3">
                {statusDistribution.map((item, index) => (
                  <div key={item.status} className="flex items-center space-x-4">
                    <div className="w-32 text-sm text-text-dark">{item.status}</div>
                    <div className="flex-1 bg-gray-200 rounded-full h-4 relative overflow-hidden">
                      <div
                        className={`${item.color} h-4 rounded-full transition-all`}
                        style={{ width: `${(item.count / portfolioHealth.totalAssignments) * 100}%` }}
                      />
                    </div>
                    <div className="w-12 text-sm font-semibold text-text-dark text-right">{item.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Strategic Outcomes */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <Target className="text-undp-blue" size={28} />
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                Strategic Outcomes
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {strategicOutcomes.map((outcome, index) => (
                <div key={outcome.metric} className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-text-dark">{outcome.metric}</span>
                    <span className="text-sm font-bold text-undp-blue">{outcome.progress}%</span>
                  </div>
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="text-2xl font-bold text-undp-dark-blue">{outcome.value}</div>
                    <div className="text-sm text-gray-600">/ {outcome.target}</div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-undp-blue to-undp-dark-blue h-2 rounded-full transition-all"
                      style={{ width: `${outcome.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Deadlines */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-6">
              <Clock className="text-undp-blue" size={28} />
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                Upcoming Deadlines
              </h2>
            </div>
            <div className="space-y-4">
              {upcomingDeadlines.map((deadline) => (
                <div
                  key={deadline.id}
                  className="flex items-center justify-between p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-xl hover:from-undp-blue/10 hover:to-undp-dark-blue/10 transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h3 className="font-semibold text-text-dark">{deadline.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        deadline.priority === 'high' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {deadline.priority}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Due: {new Date(deadline.dueDate).toLocaleDateString()}</span>
                      <span>{deadline.daysLeft} days remaining</span>
                    </div>
                  </div>
                  <Link
                    href={`/dashboard/assignments/${deadline.id}`}
                    className="text-undp-blue hover:text-undp-dark-blue"
                  >
                    View →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Key Highlights */}
          <div className="card-modern">
            <div className="flex items-center space-x-3 mb-6">
              <TrendingUp className="text-undp-blue" size={28} />
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                Recent Highlights
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
                <CheckCircle className="text-green-600 mb-2" size={24} />
                <h3 className="font-semibold text-text-dark mb-1">5 Projects Completed</h3>
                <p className="text-sm text-gray-600">This quarter</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                <Users className="text-blue-600 mb-2" size={24} />
                <h3 className="font-semibold text-text-dark mb-1">3 New Partners</h3>
                <p className="text-sm text-gray-600">MoU signed</p>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl">
                <Briefcase className="text-purple-600 mb-2" size={24} />
                <h3 className="font-semibold text-text-dark mb-1">12 Active Assignments</h3>
                <p className="text-sm text-gray-600">On track</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

