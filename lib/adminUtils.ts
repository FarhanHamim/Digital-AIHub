// Admin Utilities
// Handles admin authentication and request management

export interface SupportRequest {
  id: string
  referenceNumber: string
  clientType: string
  name: string
  organization: string
  email: string
  phone: string
  purpose: string
  urgency: string
  scope: string
  expectedOutputs: string
  timeline: string
  description: string
  uploadFileName?: string
  status: 'pending' | 'approved' | 'rejected' | 'in-progress' | 'completed'
  submittedAt: string
  reviewedAt?: string
  reviewedBy?: string
  adminNotes?: string
}

const ADMIN_KEY = 'adminLoggedIn'
const ADMIN_USER_KEY = 'adminUser'
const SUPPORT_REQUESTS_KEY = 'supportRequests'
const ADMIN_USERS_KEY = 'adminUsers'

// Admin Authentication
export function loginAdmin(username: string, password: string): boolean {
  // Admin credentials from environment variables (with fallback for development)
  const defaultAdmin = {
    username: process.env.NEXT_PUBLIC_ADMIN_USERNAME || 'admin',
    password: process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'admin123',
    name: 'Admin User',
    email: 'admin@undp.org',
  }

  // Check credentials
  if (username === defaultAdmin.username && password === defaultAdmin.password) {
    localStorage.setItem(ADMIN_KEY, 'true')
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(defaultAdmin))
    return true
  }

  // Check stored admin users
  const storedAdmins = getAdminUsers()
  const admin = storedAdmins.find(a => a.username === username && a.password === password)
  
  if (admin) {
    localStorage.setItem(ADMIN_KEY, 'true')
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify({ ...admin, password: undefined }))
    return true
  }

  return false
}

export function logoutAdmin(): void {
  localStorage.removeItem(ADMIN_KEY)
  localStorage.removeItem(ADMIN_USER_KEY)
}

export function isAdminLoggedIn(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(ADMIN_KEY) === 'true'
}

export function getAdminUser() {
  if (typeof window === 'undefined') return null
  try {
    const stored = localStorage.getItem(ADMIN_USER_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

// Support Requests Management
export function getSupportRequests(): SupportRequest[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(SUPPORT_REQUESTS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function saveSupportRequest(request: Omit<SupportRequest, 'id' | 'submittedAt' | 'status'>): string {
  const requests = getSupportRequests()
  const newRequest: SupportRequest = {
    ...request,
    id: `req-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  }
  
  requests.unshift(newRequest)
  localStorage.setItem(SUPPORT_REQUESTS_KEY, JSON.stringify(requests))
  
  // Dispatch event for real-time updates
  window.dispatchEvent(new CustomEvent('supportRequestsUpdated'))
  
  return newRequest.id
}

export function updateSupportRequestStatus(
  requestId: string,
  status: SupportRequest['status'],
  adminNotes?: string
): void {
  const requests = getSupportRequests()
  const request = requests.find(r => r.id === requestId)
  
  if (request) {
    request.status = status
    request.reviewedAt = new Date().toISOString()
    request.reviewedBy = getAdminUser()?.name || 'Admin'
    if (adminNotes) {
      request.adminNotes = adminNotes
    }
    
    localStorage.setItem(SUPPORT_REQUESTS_KEY, JSON.stringify(requests))
    window.dispatchEvent(new CustomEvent('supportRequestsUpdated'))
  }
}

export function deleteSupportRequest(requestId: string): void {
  const requests = getSupportRequests()
  const filtered = requests.filter(r => r.id !== requestId)
  localStorage.setItem(SUPPORT_REQUESTS_KEY, JSON.stringify(filtered))
  window.dispatchEvent(new CustomEvent('supportRequestsUpdated'))
}

// Admin Users Management
export interface AdminUser {
  id: string
  username: string
  password: string
  name: string
  email: string
  role: 'admin' | 'moderator'
  createdAt: string
}

export function getAdminUsers(): AdminUser[] {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(ADMIN_USERS_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export function addAdminUser(user: Omit<AdminUser, 'id' | 'createdAt'>): void {
  const users = getAdminUsers()
  const newUser: AdminUser = {
    ...user,
    id: `admin-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date().toISOString(),
  }
  users.push(newUser)
  localStorage.setItem(ADMIN_USERS_KEY, JSON.stringify(users))
}

export function deleteAdminUser(userId: string): void {
  const users = getAdminUsers()
  const filtered = users.filter(u => u.id !== userId)
  localStorage.setItem(ADMIN_USERS_KEY, JSON.stringify(filtered))
}

// Get statistics for admin dashboard
export function getAdminStats() {
  const requests = getSupportRequests()
  const activities = typeof window !== 'undefined' ? 
    JSON.parse(localStorage.getItem('userActivities') || '[]') : []
  
  return {
    totalRequests: requests.length,
    pendingRequests: requests.filter(r => r.status === 'pending').length,
    approvedRequests: requests.filter(r => r.status === 'approved').length,
    rejectedRequests: requests.filter(r => r.status === 'rejected').length,
    inProgressRequests: requests.filter(r => r.status === 'in-progress').length,
    completedRequests: requests.filter(r => r.status === 'completed').length,
    totalActivities: activities.length,
    urgentRequests: requests.filter(r => r.urgency === 'urgent' || r.urgency === 'high').length,
  }
}

