'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, MapPin, Clock, Users, ExternalLink, Presentation, FlaskConical, MessageSquare, Video } from 'lucide-react'
import { motion } from 'framer-motion'
import { format, parseISO, isPast, isToday, isFuture } from 'date-fns'
import { events, Event } from '@/data/events'
import { trackRegistration } from '@/lib/userActivity'

const typeIcons: Record<string, any> = {
  Workshop: Presentation,
  Training: Users,
  FGD: MessageSquare,
  Clinic: FlaskConical,
  Conference: Calendar,
  Webinar: Video,
}

export default function EventDetail() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string
  const [event, setEvent] = useState(events.find(e => e.id === id))

  useEffect(() => {
    if (!event) {
      router.push('/media-events')
    }
  }, [event, router])

  if (!event) {
    return (
      <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-header text-3xl font-bold text-undp-dark-blue mb-4">Event Not Found</h1>
          <p className="text-text-dark mb-6">The event you're looking for doesn't exist.</p>
          <Link href="/media-events" className="btn-primary inline-flex items-center">
            <ArrowLeft className="mr-2" size={18} />
            Back to Media & Events
          </Link>
        </div>
      </div>
    )
  }

  const eventDate = parseISO(event.date)
  const IconComponent = typeIcons[event.type] || Calendar
  const isEventPast = isPast(eventDate) && !isToday(eventDate)
  const isEventToday = isToday(eventDate)
  const isEventFuture = isFuture(eventDate)

  let status = 'Past'
  if (isEventFuture) status = 'Upcoming'
  else if (isEventToday) status = 'Ongoing'

  // Generate detailed content based on event
  const getEventDetails = (event: Event) => {
    const baseContent = {
      agenda: [
        'Welcome and Introduction',
        'Key Presentations',
        'Interactive Sessions',
        'Q&A and Discussion',
        'Closing Remarks',
      ],
      objectives: [
        'Enhance understanding of the topic',
        'Share best practices and experiences',
        'Foster collaboration and networking',
        'Identify opportunities for future engagement',
      ],
      targetAudience: [
        'Government officials',
        'UNDP project team members',
        'Development partners',
        'Industry representatives',
      ],
    }

    switch (event.type) {
      case 'Training':
        return {
          ...baseContent,
          agenda: [
            'Introduction to Training Topic',
            'Theoretical Foundations',
            'Hands-on Practical Exercises',
            'Case Studies and Examples',
            'Q&A and Wrap-up',
          ],
          objectives: [
            'Build practical skills and knowledge',
            'Provide hands-on experience',
            'Enable immediate application in work',
            'Create a learning community',
          ],
        }
      case 'Workshop':
        return {
          ...baseContent,
          agenda: [
            'Workshop Overview and Objectives',
            'Interactive Group Activities',
            'Breakout Sessions',
            'Group Presentations',
            'Action Planning',
          ],
          objectives: [
            'Deep dive into specific topics',
            'Collaborative problem-solving',
            'Develop actionable plans',
            'Build working relationships',
          ],
        }
      case 'Clinic':
        return {
          ...baseContent,
          agenda: [
            'One-on-one Consultations',
            'Technical Support Sessions',
            'Best Practice Sharing',
            'Resource Recommendations',
            'Follow-up Planning',
          ],
          objectives: [
            'Provide personalized support',
            'Address specific challenges',
            'Share tailored solutions',
            'Establish ongoing support channels',
          ],
        }
      default:
        return baseContent
    }
  }

  const eventDetails = getEventDetails(event)

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/media-events" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to Media & Events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="card-modern mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <IconComponent className="text-undp-blue" size={24} />
              <span className="px-3 py-1 bg-undp-blue/10 text-undp-blue rounded-lg text-xs font-semibold">
                {event.type}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                status === 'Upcoming' ? 'bg-blue-100 text-blue-800' :
                status === 'Ongoing' ? 'bg-green-100 text-green-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {status}
              </span>
            </div>

            <h1 className="font-header text-3xl sm:text-4xl font-extrabold text-undp-dark-blue mb-6">
              {event.title}
            </h1>

            <p className="text-lg text-text-dark leading-relaxed mb-6">
              {event.description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gradient-to-r from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
              <div className="flex items-center space-x-2">
                <Calendar className="text-undp-blue" size={20} />
                <div>
                  <p className="text-xs text-gray-600">Date</p>
                  <p className="font-semibold text-text-dark">{format(eventDate, 'EEEE, MMMM d, yyyy')}</p>
                </div>
              </div>
              {event.location && (
                <div className="flex items-center space-x-2">
                  <MapPin className="text-undp-blue" size={20} />
                  <div>
                    <p className="text-xs text-gray-600">Location</p>
                    <p className="font-semibold text-text-dark">{event.location}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Event Details */}
          <div className="card-modern mb-8">
            <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
              Event Details
            </h2>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-text-dark mb-3 flex items-center">
                  <Clock className="mr-2 text-undp-blue" size={18} />
                  Agenda
                </h3>
                <ol className="space-y-2 ml-6">
                  {eventDetails.agenda.map((item, idx) => (
                    <li key={idx} className="flex items-start text-text-dark">
                      <span className="font-semibold text-undp-blue mr-2">{idx + 1}.</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="font-semibold text-text-dark mb-3 flex items-center">
                  <Users className="mr-2 text-undp-blue" size={18} />
                  Objectives
                </h3>
                <ul className="space-y-2 ml-6">
                  {eventDetails.objectives.map((objective, idx) => (
                    <li key={idx} className="flex items-start text-text-dark">
                      <span className="text-undp-blue mr-2 mt-1">•</span>
                      <span>{objective}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-text-dark mb-3">Target Audience</h3>
                <div className="flex flex-wrap gap-2">
                  {eventDetails.targetAudience.map((audience, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue rounded-lg text-sm"
                    >
                      {audience}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Registration */}
          {status === 'Upcoming' && event.registrationUrl && (
            <div className="card-modern bg-gradient-to-r from-undp-blue/10 to-undp-dark-blue/10 border-undp-blue/30 mb-8">
              <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
                Registration
              </h2>
              <p className="text-text-dark mb-4">
                This event is open for registration. Secure your spot by registering early.
              </p>
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center"
                onClick={() => {
                  trackRegistration(event.title, event.id)
                }}
              >
                Register Now
                <ExternalLink className="ml-2" size={18} />
              </a>
            </div>
          )}

          {/* Contact */}
          <div className="card-modern">
            <h2 className="font-header text-xl font-bold text-undp-dark-blue mb-4">
              Questions?
            </h2>
            <p className="text-text-dark mb-4">
              For more information about this event, please contact:
            </p>
            <div className="space-y-2">
              <p className="text-text-dark">
                <strong>Email:</strong>{' '}
                <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue">
                  info.bd@undp.org
                </a>
              </p>
              <p className="text-text-dark">
                <strong>Phone:</strong>{' '}
                <a href="tel:+880255667777" className="text-undp-blue hover:text-undp-dark-blue">
                  +880 2 5566 7777
                </a>
              </p>
            </div>
          </div>

          {/* Back Link */}
          <div className="mt-8 text-center">
            <Link href="/media-events" className="btn-secondary inline-flex items-center">
              <ArrowLeft className="mr-2" size={18} />
              View All Events
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

