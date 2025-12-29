// User Activity Tracking Utility
// Tracks user activities and stores them in localStorage

export interface Activity {
  id: string
  type: 'Download' | 'View' | 'Registered' | 'Submitted' | 'Saved' | 'Completed' | 'Assignment Update'
  item: string
  date: string // ISO date string
  metadata?: {
    resourceId?: string
    resourceType?: string
    eventId?: string
    assignmentId?: string
    [key: string]: any
  }
}

export interface SavedResource {
  id: string
  title: string
  type: string
  format?: string
  category?: string
  downloadUrl?: string
  savedDate: string // ISO date string
}

const ACTIVITIES_KEY = 'userActivities'
const SAVED_RESOURCES_KEY = 'savedResources'

// Get all activities
export function getActivities(): Activity[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(ACTIVITIES_KEY)
    if (!stored) return []
    return JSON.parse(stored)
  } catch (error) {
    console.error('Error reading activities:', error)
    return []
  }
}

// Add a new activity
export function addActivity(activity: Omit<Activity, 'id' | 'date'>): void {
  if (typeof window === 'undefined') return
  
  try {
    const activities = getActivities()
    const newActivity: Activity = {
      ...activity,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString(),
    }
    
    // Add to beginning of array (most recent first)
    activities.unshift(newActivity)
    
    // Keep only last 100 activities
    const limitedActivities = activities.slice(0, 100)
    
    localStorage.setItem(ACTIVITIES_KEY, JSON.stringify(limitedActivities))
    
    // Dispatch event for real-time updates
    window.dispatchEvent(new CustomEvent('activityUpdated'))
  } catch (error) {
    console.error('Error adding activity:', error)
  }
}

// Track resource download
export function trackDownload(resourceTitle: string, resourceId?: string, resourceType?: string, downloadUrl?: string): void {
  addActivity({
    type: 'Download',
    item: resourceTitle,
    metadata: {
      resourceId,
      resourceType,
      downloadUrl,
    },
  })
  
  // Also save as saved resource if not already saved
  if (resourceId && downloadUrl) {
    const savedResources = getSavedResources()
    const exists = savedResources.find(r => r.id === resourceId)
    
    if (!exists) {
      saveResource({
        id: resourceId,
        title: resourceTitle,
        type: resourceType || 'Resource',
        downloadUrl,
        savedDate: new Date().toISOString(),
      })
    }
  }
}

// Track resource view
export function trackView(itemTitle: string, itemId?: string, itemType?: string): void {
  addActivity({
    type: 'View',
    item: itemTitle,
    metadata: {
      resourceId: itemId,
      resourceType: itemType,
    },
  })
}

// Track event registration
export function trackRegistration(eventTitle: string, eventId?: string): void {
  addActivity({
    type: 'Registered',
    item: eventTitle,
    metadata: {
      eventId,
    },
  })
}

// Track support request submission
export function trackSupportRequest(requestTitle: string, requestId?: string): void {
  addActivity({
    type: 'Submitted',
    item: `Request Support - ${requestTitle}`,
    metadata: {
      requestId,
    },
  })
}

// Track assignment update
export function trackAssignmentUpdate(assignmentTitle: string, assignmentId?: string): void {
  addActivity({
    type: 'Assignment Update',
    item: assignmentTitle,
    metadata: {
      assignmentId,
    },
  })
}

// Track course completion
export function trackCompletion(courseTitle: string, courseId?: string): void {
  addActivity({
    type: 'Completed',
    item: courseTitle,
    metadata: {
      courseId,
    },
  })
}

// Get saved resources
export function getSavedResources(): SavedResource[] {
  if (typeof window === 'undefined') return []
  
  try {
    const stored = localStorage.getItem(SAVED_RESOURCES_KEY)
    if (!stored) return []
    return JSON.parse(stored)
  } catch (error) {
    console.error('Error reading saved resources:', error)
    return []
  }
}

// Save a resource
export function saveResource(resource: SavedResource): void {
  if (typeof window === 'undefined') return
  
  try {
    const savedResources = getSavedResources()
    
    // Check if already exists
    const existingIndex = savedResources.findIndex(r => r.id === resource.id)
    
    if (existingIndex >= 0) {
      // Update existing
      savedResources[existingIndex] = resource
    } else {
      // Add new
      savedResources.unshift(resource)
    }
    
    localStorage.setItem(SAVED_RESOURCES_KEY, JSON.stringify(savedResources))
    
    // Dispatch event for real-time updates
    window.dispatchEvent(new CustomEvent('savedResourcesUpdated'))
  } catch (error) {
    console.error('Error saving resource:', error)
  }
}

// Remove saved resource
export function removeSavedResource(resourceId: string): void {
  if (typeof window === 'undefined') return
  
  try {
    const savedResources = getSavedResources()
    const filtered = savedResources.filter(r => r.id !== resourceId)
    localStorage.setItem(SAVED_RESOURCES_KEY, JSON.stringify(filtered))
    
    // Dispatch event for real-time updates
    window.dispatchEvent(new CustomEvent('savedResourcesUpdated'))
  } catch (error) {
    console.error('Error removing saved resource:', error)
  }
}

// Get statistics from activities
export function getStats() {
  const activities = getActivities()
  const savedResources = getSavedResources()
  
  const now = new Date()
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  
  // Filter activities from this month
  const thisMonthActivities = activities.filter(a => {
    const activityDate = new Date(a.date)
    return activityDate >= startOfMonth
  })
  
  // Filter activities from last month
  const lastMonthActivities = activities.filter(a => {
    const activityDate = new Date(a.date)
    return activityDate >= startOfLastMonth && activityDate < startOfMonth
  })
  
  const downloads = activities.filter(a => a.type === 'Download')
  const views = activities.filter(a => a.type === 'View')
  const registrations = activities.filter(a => a.type === 'Registered')
  const supportRequests = activities.filter(a => a.type === 'Submitted')
  
  const thisMonthDownloads = thisMonthActivities.filter(a => a.type === 'Download').length
  const lastMonthDownloads = lastMonthActivities.filter(a => a.type === 'Download').length
  const downloadsChange = thisMonthDownloads - lastMonthDownloads
  
  const thisMonthViews = thisMonthActivities.filter(a => a.type === 'View').length
  const lastMonthViews = lastMonthActivities.filter(a => a.type === 'View').length
  const viewsChange = thisMonthViews - lastMonthViews
  
  const thisMonthRegistrations = thisMonthActivities.filter(a => a.type === 'Registered').length
  const lastMonthRegistrations = lastMonthActivities.filter(a => a.type === 'Registered').length
  const registrationsChange = thisMonthRegistrations - lastMonthRegistrations
  
  const pendingRequests = supportRequests.filter((_, index) => index < supportRequests.length - 1).length
  
  return {
    downloads: {
      total: downloads.length,
      thisMonth: thisMonthDownloads,
      change: downloadsChange,
      changeText: downloadsChange > 0 ? `+${downloadsChange} this month` : downloadsChange < 0 ? `${downloadsChange} this month` : 'No change',
    },
    views: {
      total: views.length,
      thisMonth: thisMonthViews,
      change: viewsChange,
      changeText: viewsChange > 0 ? `+${viewsChange} this month` : viewsChange < 0 ? `${viewsChange} this month` : 'No change',
    },
    registrations: {
      total: registrations.length,
      thisMonth: thisMonthRegistrations,
      change: registrationsChange,
      changeText: registrationsChange > 0 ? `+${registrationsChange} this month` : registrationsChange < 0 ? `${registrationsChange} this month` : 'No change',
    },
    supportRequests: {
      total: supportRequests.length,
      pending: pendingRequests,
      changeText: pendingRequests > 0 ? `${pendingRequests} pending` : 'All resolved',
    },
    savedResources: {
      total: savedResources.length,
    },
  }
}

