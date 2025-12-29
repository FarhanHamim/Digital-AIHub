'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  Shield,
  Users,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  TrendingUp,
  Settings,
  LogOut,
  AlertCircle,
  Activity,
  Plus,
  Edit,
  Trash2,
  Eye,
} from 'lucide-react'
import { isAdminLoggedIn, getAdminUser, logoutAdmin, getAdminStats, getSupportRequests, updateSupportRequestStatus, deleteSupportRequest, type SupportRequest } from '@/lib/adminUtils'
import { X } from 'lucide-react'
import { format } from 'date-fns'
import { AnimatePresence } from 'framer-motion'

export default function AdminPanel() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'requests' | 'users' | 'content' | 'settings'>('overview')
  const [adminUser, setAdminUser] = useState<any>(null)
  const [stats, setStats] = useState(getAdminStats())
  const [supportRequests, setSupportRequests] = useState<SupportRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<SupportRequest | null>(null)
  const [showRequestModal, setShowRequestModal] = useState(false)
  const [adminNotes, setAdminNotes] = useState('')

  useEffect(() => {
    if (!isAdminLoggedIn()) {
      router.push('/admin/login')
      return
    }

    setAdminUser(getAdminUser())
    loadData()

    // Listen for updates
    const handleUpdate = () => {
      loadData()
    }
    
    window.addEventListener('supportRequestsUpdated', handleUpdate)

    return () => {
      window.removeEventListener('supportRequestsUpdated', handleUpdate)
    }
  }, [router])

  const loadData = () => {
    setStats(getAdminStats())
    setSupportRequests(getSupportRequests())
  }

  const handleLogout = () => {
    logoutAdmin()
    // Dispatch event to notify navbar of admin logout
    window.dispatchEvent(new Event('adminLogout'))
    router.push('/admin/login')
  }

  const handleApproveRequest = (requestId: string) => {
    updateSupportRequestStatus(requestId, 'approved', adminNotes)
    setShowRequestModal(false)
    setSelectedRequest(null)
    setAdminNotes('')
    loadData()
  }

  const handleRejectRequest = (requestId: string) => {
    updateSupportRequestStatus(requestId, 'rejected', adminNotes)
    setShowRequestModal(false)
    setSelectedRequest(null)
    setAdminNotes('')
    loadData()
  }

  const handleViewRequest = (request: SupportRequest) => {
    setSelectedRequest(request)
    setAdminNotes(request.adminNotes || '')
    setShowRequestModal(true)
  }

  const getStatusColor = (status: SupportRequest['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      case 'approved':
        return 'bg-green-100 text-green-700 border-green-300'
      case 'rejected':
        return 'bg-red-100 text-red-700 border-red-300'
      case 'in-progress':
        return 'bg-blue-100 text-blue-700 border-blue-300'
      case 'completed':
        return 'bg-purple-100 text-purple-700 border-purple-300'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'urgent':
        return 'bg-red-100 text-red-700'
      case 'high':
        return 'bg-orange-100 text-orange-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'low':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-undp-blue"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <Shield size={24} />
              </div>
              <div>
                <h1 className="font-header text-2xl font-bold">Admin Panel</h1>
                <p className="text-sm text-white/80">Welcome, {adminUser.name}</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex space-x-2 border-b border-gray-200 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'requests', label: 'Support Requests', icon: FileText },
            { id: 'users', label: 'Users', icon: Users },
            { id: 'content', label: 'Content', icon: Settings },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map((tab) => {
            const IconComponent = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4 sm:px-6 py-3 font-semibold text-sm sm:text-base transition-all border-b-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-undp-blue text-undp-blue'
                    : 'border-transparent text-text-dark hover:text-undp-blue'
                }`}
              >
                <IconComponent size={18} />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: 'Total Requests', value: stats.totalRequests, icon: FileText, color: 'from-blue-500 to-blue-600' },
                { label: 'Pending Review', value: stats.pendingRequests, icon: Clock, color: 'from-yellow-500 to-yellow-600' },
                { label: 'Approved', value: stats.approvedRequests, icon: CheckCircle, color: 'from-green-500 to-green-600' },
                { label: 'Urgent', value: stats.urgentRequests, icon: AlertCircle, color: 'from-red-500 to-red-600' },
              ].map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="card-glass"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <IconComponent className="text-white" size={24} />
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold text-undp-dark-blue mb-1">
                      {stat.value}
                    </h3>
                    <p className="text-sm text-text-dark">{stat.label}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Recent Requests */}
            <div className="card-modern">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                  Recent Support Requests
                </h2>
                <button
                  onClick={() => setActiveTab('requests')}
                  className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue"
                >
                  View All →
                </button>
              </div>
              <div className="space-y-4">
                {supportRequests.slice(0, 5).map((request) => (
                  <div
                    key={request.id}
                    className="p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all cursor-pointer"
                    onClick={() => handleViewRequest(request)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(request.status)}`}>
                            {request.status}
                          </span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${getUrgencyColor(request.urgency)}`}>
                            {request.urgency}
                          </span>
                          <span className="text-xs text-gray-500">
                            {request.referenceNumber}
                          </span>
                        </div>
                        <h3 className="font-semibold text-text-dark mb-1">{request.purpose || 'Support Request'}</h3>
                        <p className="text-sm text-gray-600 mb-2">{request.name} • {request.organization}</p>
                        <p className="text-xs text-gray-500">
                          Submitted {format(new Date(request.submittedAt), 'MMM d, yyyy h:mm a')}
                        </p>
                      </div>
                      <Eye className="text-gray-400" size={20} />
                    </div>
                  </div>
                ))}
                {supportRequests.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <FileText className="mx-auto mb-4 text-gray-400" size={48} />
                    <p>No support requests yet</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Support Requests Tab */}
        {activeTab === 'requests' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-modern"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                Support Requests
              </h2>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {supportRequests.length} total
                </span>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['all', 'pending', 'approved', 'rejected', 'in-progress', 'completed'].map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    // Filter logic would go here
                  }}
                  className="px-3 py-1 rounded-lg text-sm font-semibold border transition-colors hover:bg-gray-50"
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>

            {/* Requests List */}
            <div className="space-y-4">
              {supportRequests.map((request) => (
                <div
                  key={request.id}
                  className="p-4 rounded-xl border border-gray-200 hover:border-undp-blue/30 hover:bg-undp-blue/5 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`px-2 py-1 rounded text-xs font-semibold border ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getUrgencyColor(request.urgency)}`}>
                          {request.urgency}
                        </span>
                        <span className="text-xs text-gray-500 font-mono">
                          {request.referenceNumber}
                        </span>
                      </div>
                      <h3 className="font-semibold text-text-dark mb-1">{request.purpose || 'Support Request'}</h3>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>{request.name}</strong> • {request.organization} • {request.email}
                      </p>
                      <p className="text-sm text-gray-600 mb-2">{request.description}</p>
                      <p className="text-xs text-gray-500">
                        Submitted {format(new Date(request.submittedAt), 'MMM d, yyyy h:mm a')}
                        {request.reviewedAt && (
                          <> • Reviewed {format(new Date(request.reviewedAt), 'MMM d, yyyy')}</>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => handleViewRequest(request)}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        title="View Details"
                      >
                        <Eye size={18} className="text-undp-blue" />
                      </button>
                      {request.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveRequest(request.id)}
                            className="p-2 rounded-lg hover:bg-green-100 transition-colors"
                            title="Approve"
                          >
                            <CheckCircle size={18} className="text-green-600" />
                          </button>
                          <button
                            onClick={() => handleRejectRequest(request.id)}
                            className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                            title="Reject"
                          >
                            <XCircle size={18} className="text-red-600" />
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this request?')) {
                            deleteSupportRequest(request.id)
                            loadData()
                          }
                        }}
                        className="p-2 rounded-lg hover:bg-red-100 transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {supportRequests.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="mx-auto mb-4 text-gray-400" size={48} />
                  <p>No support requests yet</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-modern"
          >
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              User Management
            </h2>
            <p className="text-text-dark mb-4">
              Manage users and their activities. (User management features coming soon)
            </p>
            <div className="text-center py-12 text-gray-500">
              <Users className="mx-auto mb-4 text-gray-400" size={48} />
              <p>User management features will be available here</p>
            </div>
          </motion.div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-modern"
          >
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              Content Management
            </h2>
            <p className="text-text-dark mb-4">
              Manage resources, events, courses, and other content. (Content management features coming soon)
            </p>
            <div className="text-center py-12 text-gray-500">
              <Settings className="mx-auto mb-4 text-gray-400" size={48} />
              <p>Content management features will be available here</p>
            </div>
          </motion.div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card-modern"
          >
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              Admin Settings
            </h2>
            <p className="text-text-dark mb-4">
              Configure admin panel settings. (Settings features coming soon)
            </p>
            <div className="text-center py-12 text-gray-500">
              <Settings className="mx-auto mb-4 text-gray-400" size={48} />
              <p>Settings features will be available here</p>
            </div>
          </motion.div>
        )}

        {/* Request Detail Modal */}
        <AnimatePresence>
          {showRequestModal && selectedRequest && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999]"
                onClick={() => {
                  setShowRequestModal(false)
                  setSelectedRequest(null)
                  setAdminNotes('')
                }}
              />
              
              <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 pointer-events-none">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 20 }}
                  className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                {/* Header */}
                <div className="bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white p-6 flex items-center justify-between">
                  <div>
                    <h2 className="font-header text-2xl font-bold">Support Request Details</h2>
                    <p className="text-sm text-white/80">{selectedRequest.referenceNumber}</p>
                  </div>
                  <button
                    onClick={() => {
                      setShowRequestModal(false)
                      setSelectedRequest(null)
                      setAdminNotes('')
                    }}
                    className="w-10 h-10 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {/* Status and Urgency */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold border ${getStatusColor(selectedRequest.status)}`}>
                      {selectedRequest.status.charAt(0).toUpperCase() + selectedRequest.status.slice(1)}
                    </span>
                    <span className={`px-3 py-1.5 rounded-lg text-sm font-semibold ${getUrgencyColor(selectedRequest.urgency)}`}>
                      {selectedRequest.urgency.charAt(0).toUpperCase() + selectedRequest.urgency.slice(1)} Priority
                    </span>
                  </div>

                  {/* Client Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Name</label>
                      <p className="text-text-dark">{selectedRequest.name}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Organization</label>
                      <p className="text-text-dark">{selectedRequest.organization}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Email</label>
                      <p className="text-text-dark break-all">{selectedRequest.email}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Phone</label>
                      <p className="text-text-dark">{selectedRequest.phone}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Client Type</label>
                      <p className="text-text-dark capitalize">{selectedRequest.clientType.replace(/-/g, ' ')}</p>
                    </div>
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Submitted</label>
                      <p className="text-text-dark">{format(new Date(selectedRequest.submittedAt), 'MMM d, yyyy h:mm a')}</p>
                    </div>
                  </div>

                  {/* Request Details */}
                  {selectedRequest.purpose && (
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Purpose</label>
                      <p className="text-text-dark">{selectedRequest.purpose}</p>
                    </div>
                  )}
                  {selectedRequest.scope && (
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Scope</label>
                      <p className="text-text-dark">{selectedRequest.scope}</p>
                    </div>
                  )}
                  {selectedRequest.expectedOutputs && (
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Expected Outputs</label>
                      <p className="text-text-dark">{selectedRequest.expectedOutputs}</p>
                    </div>
                  )}
                  {selectedRequest.timeline && (
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Timeline</label>
                      <p className="text-text-dark">{selectedRequest.timeline}</p>
                    </div>
                  )}
                  {selectedRequest.description && (
                    <div className="space-y-1">
                      <label className="text-sm font-semibold text-gray-600 block">Description</label>
                      <p className="text-text-dark whitespace-pre-wrap bg-gray-50 p-4 rounded-lg border border-gray-200">{selectedRequest.description}</p>
                    </div>
                  )}

                  {/* Admin Notes */}
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 block">Admin Notes</label>
                    <textarea
                      value={adminNotes}
                      onChange={(e) => setAdminNotes(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-undp-blue focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Add notes about this request..."
                    />
                  </div>

                  {/* Review History */}
                  {selectedRequest.reviewedAt && (
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <p className="text-sm text-gray-600">
                        Reviewed by <strong className="text-gray-900">{selectedRequest.reviewedBy}</strong> on{' '}
                        <strong className="text-gray-900">{format(new Date(selectedRequest.reviewedAt), 'MMM d, yyyy h:mm a')}</strong>
                      </p>
                      {selectedRequest.adminNotes && (
                        <p className="text-sm text-gray-600 mt-2 pt-2 border-t border-gray-300">
                          <strong>Notes:</strong> {selectedRequest.adminNotes}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Footer Actions */}
                {selectedRequest.status === 'pending' && (
                  <div className="border-t border-gray-200 p-6 flex items-center justify-end space-x-3">
                    <button
                      onClick={() => {
                        setShowRequestModal(false)
                        setSelectedRequest(null)
                        setAdminNotes('')
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => handleRejectRequest(selectedRequest.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center space-x-2"
                    >
                      <XCircle size={18} />
                      <span>Reject</span>
                    </button>
                    <button
                      onClick={() => handleApproveRequest(selectedRequest.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                    >
                      <CheckCircle size={18} />
                      <span>Approve</span>
                    </button>
                  </div>
                )}
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

