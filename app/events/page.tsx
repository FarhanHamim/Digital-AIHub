'use client'

import { useState, useMemo } from 'react'
import { events, Event } from '@/data/events'
import { Search, Calendar, MapPin, ExternalLink, Clock, Users, Presentation, FlaskConical, MessageSquare, Video } from 'lucide-react'
import { motion } from 'framer-motion'
import { format, parseISO, isPast, isToday, isFuture } from 'date-fns'

const typeIcons: Record<string, any> = {
  Workshop: Presentation,
  Training: Users,
  FGD: MessageSquare,
  Clinic: FlaskConical,
  Conference: Calendar,
  Webinar: Video,
}

const statusColors: Record<string, string> = {
  Upcoming: 'bg-blue-100 text-blue-800',
  Ongoing: 'bg-green-100 text-green-800',
  Past: 'bg-gray-100 text-gray-800',
}

export default function Events() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string>('All')
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list')

  const types = ['All', 'Workshop', 'Training', 'FGD', 'Clinic', 'Conference', 'Webinar'] as const

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesType = selectedType === 'All' || event.type === selectedType
      return matchesSearch && matchesType
    })
  }, [searchQuery, selectedType])

  const sortedEvents = useMemo(() => {
    return [...filteredEvents].sort((a, b) => {
      const dateA = parseISO(a.date)
      const dateB = parseISO(b.date)
      return dateB.getTime() - dateA.getTime()
    })
  }, [filteredEvents])

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 px-4">
            <span className="gradient-text">Events & Activities</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Stay updated with our workshops, training sessions, and capacity building activities
          </p>
        </motion.div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative max-w-3xl mx-auto">
            <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" size={22} />
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-4 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-lg transition-all text-lg"
            />
          </div>

          {/* Type Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {types.map((type) => (
              <motion.button
                key={type}
                onClick={() => setSelectedType(type)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  selectedType === type
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                    : 'bg-white/90 backdrop-blur-sm text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200 hover:border-undp-blue/30 shadow-md'
                }`}
              >
                {type}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-center text-text-dark">
          <span className="text-sm">
            Showing {filteredEvents.length} of {events.length} events
          </span>
        </div>

        {/* Events List */}
        {sortedEvents.length > 0 ? (
          <div className="space-y-6">
            {sortedEvents.map((event, index) => {
              const eventDate = parseISO(event.date)
              const IconComponent = typeIcons[event.type] || Calendar
              const isEventPast = isPast(eventDate) && !isToday(eventDate)
              const isEventToday = isToday(eventDate)
              const isEventFuture = isFuture(eventDate)

              let status = 'Past'
              if (isEventFuture) status = 'Upcoming'
              else if (isEventToday) status = 'Ongoing'

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -8 }}
                  className="card-modern group"
                >
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Date Section */}
                    <div className="flex-shrink-0">
                      <div className="bg-undp-blue/10 rounded-lg p-4 text-center min-w-[100px]">
                        <div className="text-3xl font-bold text-undp-blue">
                          {format(eventDate, 'd')}
                        </div>
                        <div className="text-sm font-semibold text-undp-dark-blue uppercase">
                          {format(eventDate, 'MMM')}
                        </div>
                        <div className="text-xs text-text-dark mt-1">
                          {format(eventDate, 'yyyy')}
                        </div>
                      </div>
                    </div>

                    {/* Content Section */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <IconComponent className="text-undp-blue" size={20} />
                            <span className="text-xs font-semibold text-undp-blue bg-undp-blue/10 px-2 py-1 rounded">
                              {event.type}
                            </span>
                            <span className={`text-xs font-semibold px-2 py-1 rounded ${statusColors[status]}`}>
                              {status}
                            </span>
                          </div>
                          <h3 className="font-header text-xl font-semibold text-undp-dark-blue mb-2">
                            {event.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-text-dark mb-4 leading-relaxed">{event.description}</p>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-text-dark">
                        {event.location && (
                          <div className="flex items-center space-x-1">
                            <MapPin size={16} />
                            <span>{event.location}</span>
                          </div>
                        )}
                        <div className="flex items-center space-x-1">
                          <Clock size={16} />
                          <span>{format(eventDate, 'EEEE, MMMM d, yyyy')}</span>
                        </div>
                      </div>

                      {event.registrationUrl && status === 'Upcoming' && (
                        <div className="mt-4">
                          <a
                            href={event.registrationUrl}
                            className="inline-flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-medium"
                          >
                            <span>Register Now</span>
                            <ExternalLink size={16} />
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-text-dark text-lg">No events found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  )
}

