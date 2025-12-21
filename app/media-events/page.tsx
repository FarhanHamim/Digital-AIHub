'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { events, Event } from '@/data/events'
import { newsItems } from '@/data/news'
import { galleryPhotos } from '@/data/gallery'
import { Search, Calendar, MapPin, ExternalLink, Clock, Users, Presentation, FlaskConical, MessageSquare, Video, Newspaper, Image as ImageIcon, ArrowRight } from 'lucide-react'
import Image from 'next/image'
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


export default function MediaEvents() {
  const [activeTab, setActiveTab] = useState<'events' | 'news' | 'gallery'>('events')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<string>('All')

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
            <span className="gradient-text">Media & Events</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Stay updated with our events, news, announcements, and media gallery
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('events')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'events'
                ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                : 'bg-white text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200'
            }`}
          >
            <Calendar className="inline mr-2" size={18} />
            Events
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'news'
                ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                : 'bg-white text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200'
            }`}
          >
            <Newspaper className="inline mr-2" size={18} />
            News & Blogs
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'gallery'
                ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg'
                : 'bg-white text-text-dark hover:bg-undp-blue/10 border-2 border-gray-200'
            }`}
          >
            <ImageIcon className="inline mr-2" size={18} />
            Photo Gallery
          </button>
        </div>

        {/* Events Tab */}
        {activeTab === 'events' && (
          <>
            {/* Search and Filters */}
            <div className="mb-12 space-y-6">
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

                          <div className="mt-4 flex items-center space-x-4">
                            {event.registrationUrl && status === 'Upcoming' && (
                              <a
                                href={event.registrationUrl}
                                className="inline-flex items-center space-x-2 text-sm text-undp-blue hover:text-undp-dark-blue font-medium"
                              >
                                <span>Register Now</span>
                                <ExternalLink size={16} />
                              </a>
                            )}
                            <Link
                              href={`/media-events/events/${event.id}`}
                              className="inline-flex items-center space-x-2 text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                            >
                              Read more
                              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </div>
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
          </>
        )}

        {/* News Tab */}
        {activeTab === 'news' && (
          <div className="space-y-6">
            {newsItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Newspaper className="text-undp-blue" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-xs px-2 py-1 bg-undp-blue/10 text-undp-blue rounded">
                        {item.category}
                      </span>
                      <span className="text-xs text-gray-600">
                        {format(new Date(item.date), 'MMM d, yyyy')}
                      </span>
                    </div>
                    <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-2 group-hover:text-undp-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-text-dark mb-4">{item.excerpt}</p>
                    <Link
                      href={`/media-events/news/${item.id}`}
                      className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                    >
                      Read more
                      <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Gallery Tab */}
        {activeTab === 'gallery' && (
          <div>
            <div className="mb-8">
              <p className="text-text-dark text-center max-w-2xl mx-auto">
                Explore photos from our events, workshops, training sessions, and field visits.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryPhotos.map((photo, index) => (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group"
                >
                  <Link href={`/media-events/gallery/${photo.id}`}>
                    <div className="card-modern p-0 overflow-hidden h-full flex flex-col">
                      <div className="relative w-full aspect-square bg-gray-100">
                        <Image
                          src={photo.imageUrl}
                          alt={photo.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-undp-blue rounded text-xs font-semibold">
                            {photo.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-semibold text-text-dark mb-2 group-hover:text-undp-blue transition-colors line-clamp-2">
                          {photo.title}
                        </h3>
                        <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">
                          {photo.description}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar size={12} />
                            <span>{format(new Date(photo.date), 'MMM d, yyyy')}</span>
                          </div>
                          <span className="text-undp-blue font-semibold group-hover:translate-x-1 transition-transform inline-flex items-center">
                            View
                            <ArrowRight className="ml-1" size={12} />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

