'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Plus, Filter, Search, Calendar, Users, FileText, CheckCircle, Clock, AlertCircle, Building2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { format } from 'date-fns'

// Mock assignment data - replace with API call
const mockAssignments = [
  {
    id: '1',
    title: 'LGI Digital Transformation Support',
    client: 'Local Government Division',
    status: 'in-progress',
    progress: 65,
    focal: 'John Doe',
    startDate: '2024-01-15',
    endDate: '2024-06-30',
    milestones: [
      { id: '1', title: 'Needs Assessment', status: 'completed', dueDate: '2024-02-15' },
      { id: '2', title: 'System Design', status: 'completed', dueDate: '2024-03-30' },
      { id: '3', title: 'Pilot Implementation', status: 'in-progress', dueDate: '2024-05-15' },
      { id: '4', title: 'Training & Handover', status: 'pending', dueDate: '2024-06-30' },
    ],
    blockers: [],
    nextSteps: ['Complete pilot testing', 'Prepare training materials'],
  },
  {
    id: '2',
    title: 'AI Readiness Assessment - DGHS',
    client: 'Directorate General of Health Services',
    status: 'planning',
    progress: 20,
    focal: 'Jane Smith',
    startDate: '2024-12-01',
    endDate: '2025-02-28',
    milestones: [
      { id: '1', title: 'Kickoff Meeting', status: 'completed', dueDate: '2024-12-05' },
      { id: '2', title: 'Assessment Framework', status: 'in-progress', dueDate: '2024-12-20' },
      { id: '3', title: 'Data Collection', status: 'pending', dueDate: '2025-01-15' },
    ],
    blockers: ['Waiting for stakeholder availability'],
    nextSteps: ['Finalize assessment framework', 'Schedule stakeholder interviews'],
  },
]

const statusColors: Record<string, string> = {
  'planning': 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  'completed': 'bg-green-100 text-green-700',
  'on-hold': 'bg-gray-100 text-gray-700',
}

export default function Assignments() {
  const router = useRouter()
  const [assignments, setAssignments] = useState(mockAssignments)
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
    }
  }, [router])

  const filteredAssignments = assignments.filter(assignment => {
    const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus
    const matchesSearch =
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.client.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesStatus && matchesSearch
  })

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="font-header text-3xl sm:text-4xl font-extrabold mb-2">
                <span className="gradient-text">Assignments</span>
              </h1>
              <p className="text-text-dark">
                Track and manage your assignments and engagements
              </p>
            </div>
            <button className="btn-primary inline-flex items-center">
              <Plus className="mr-2" size={18} />
              New Assignment
            </button>
          </div>

          {/* Filters */}
          <div className="card-modern mb-8">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search assignments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter size={18} className="text-text-dark" />
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-undp-blue"
                >
                  <option value="all">All Status</option>
                  <option value="planning">Planning</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>
            </div>
          </div>

          {/* Assignments List */}
          <div className="space-y-6">
            {filteredAssignments.map((assignment, index) => (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-modern"
              >
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Main Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-2">
                          {assignment.title}
                        </h2>
                        <div className="flex items-center space-x-4 text-sm text-text-dark mb-3">
                          <div className="flex items-center space-x-1">
                            <Building2 size={14} />
                            <span>{assignment.client}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users size={14} />
                            <span>Focal: {assignment.focal}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[assignment.status]}`}>
                        {assignment.status.replace('-', ' ')}
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-text-dark">Progress</span>
                        <span className="text-sm font-bold text-undp-blue">{assignment.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-undp-blue to-undp-dark-blue h-2 rounded-full transition-all"
                          style={{ width: `${assignment.progress}%` }}
                        />
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="flex items-center space-x-4 text-sm text-text-dark mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar size={14} />
                        <span>
                          {format(new Date(assignment.startDate), 'MMM d')} - {format(new Date(assignment.endDate), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>

                    {/* Milestones */}
                    <div className="mb-4">
                      <h3 className="text-sm font-semibold text-text-dark mb-2">Milestones</h3>
                      <div className="space-y-2">
                        {assignment.milestones.map((milestone) => (
                          <div key={milestone.id} className="flex items-center space-x-2 text-sm">
                            {milestone.status === 'completed' ? (
                              <CheckCircle className="text-green-600" size={16} />
                            ) : milestone.status === 'in-progress' ? (
                              <Clock className="text-blue-600" size={16} />
                            ) : (
                              <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                            )}
                            <span className={milestone.status === 'completed' ? 'line-through text-gray-500' : 'text-text-dark'}>
                              {milestone.title}
                            </span>
                            <span className="text-xs text-gray-500">
                              ({format(new Date(milestone.dueDate), 'MMM d')})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Blockers & Next Steps */}
                    {(assignment.blockers.length > 0 || assignment.nextSteps.length > 0) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {assignment.blockers.length > 0 && (
                          <div className="p-3 bg-red-50 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <AlertCircle className="text-red-600" size={16} />
                              <span className="text-sm font-semibold text-red-700">Blockers</span>
                            </div>
                            <ul className="space-y-1">
                              {assignment.blockers.map((blocker, idx) => (
                                <li key={idx} className="text-xs text-red-600">• {blocker}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {assignment.nextSteps.length > 0 && (
                          <div className="p-3 bg-blue-50 rounded-lg">
                            <div className="flex items-center space-x-2 mb-2">
                              <CheckCircle className="text-blue-600" size={16} />
                              <span className="text-sm font-semibold text-blue-700">Next Steps</span>
                            </div>
                            <ul className="space-y-1">
                              {assignment.nextSteps.map((step, idx) => (
                                <li key={idx} className="text-xs text-blue-600">• {step}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="lg:w-48 flex flex-col space-y-2">
                    <Link
                      href={`/dashboard/assignments/${assignment.id}`}
                      className="btn-secondary text-center text-sm py-2"
                    >
                      View Details
                    </Link>
                    <button className="btn-secondary text-center text-sm py-2">
                      <FileText className="inline mr-1" size={14} />
                      Documents
                    </button>
                    <button className="btn-secondary text-center text-sm py-2">
                      Update Progress
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredAssignments.length === 0 && (
            <div className="card-modern text-center py-12">
              <FileText className="mx-auto mb-4 text-gray-400" size={48} />
              <p className="text-text-dark">No assignments found matching your criteria.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

