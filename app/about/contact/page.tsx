'use client'

import Link from 'next/link'
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        <Link href="/about" className="inline-flex items-center text-sm text-undp-blue hover:text-undp-dark-blue mb-8">
          <ArrowLeft className="mr-2" size={16} />
          Back to About
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6">
            <span className="gradient-text">Contact</span>
          </h1>
          <p className="text-lg text-text-dark mb-8">
            Get in touch with the Digital & AI Hub team. We're here to support your digital innovation needs.
          </p>

          <div className="card-modern space-y-8">
            {/* Office Information */}
            <section>
              <div className="flex items-center space-x-3 mb-4">
                <MapPin className="text-undp-blue" size={24} />
                <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                  Office Location
                </h2>
              </div>
              <p className="text-text-dark">
                UNDP Bangladesh Country Office
                <br />
                Dhaka, Bangladesh
              </p>
            </section>

            {/* Contact Methods */}
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-6">
                Contact Methods
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-undp-blue" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-dark mb-2">Email</h3>
                    <a href="mailto:info.bd@undp.org" className="text-undp-blue hover:text-undp-dark-blue transition-colors">
                      info.bd@undp.org
                    </a>
                    <p className="text-sm text-gray-600 mt-1">For general inquiries</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-undp-blue/20 to-undp-dark-blue/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-undp-blue" size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-text-dark mb-2">Phone</h3>
                    <a href="tel:+880255667777" className="text-undp-blue hover:text-undp-dark-blue transition-colors">
                      +880 2 5566 7777
                    </a>
                    <p className="text-sm text-gray-600 mt-1">Office hours: Sunday - Thursday</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Office Hours */}
            <section>
              <div className="flex items-center space-x-3 mb-4">
                <Clock className="text-undp-blue" size={24} />
                <h2 className="font-header text-2xl font-bold text-undp-dark-blue">
                  Office Hours
                </h2>
              </div>
              <div className="text-text-dark">
                <p className="mb-2"><strong>Sunday - Thursday:</strong> 9:00 AM - 5:00 PM</p>
                <p className="mb-2"><strong>Friday - Saturday:</strong> Closed</p>
                <p className="text-sm text-gray-600 mt-4">
                  Note: Office hours may vary during holidays. Please contact us in advance for appointments.
                </p>
              </div>
            </section>

            {/* Engagement Channels */}
            <section>
              <h2 className="font-header text-2xl font-bold text-undp-dark-blue mb-4">
                Engagement Channels
              </h2>
              <div className="space-y-4">
                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Service Requests</h3>
                  <p className="text-sm text-text-dark mb-3">
                    Submit a service request through our guided form for technical support, capacity building, or collaboration.
                  </p>
                  <Link href="/request-support" className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue">
                    Request Support
                    <Send className="ml-2" size={14} />
                  </Link>
                </div>

                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Innovation Ideas</h3>
                  <p className="text-sm text-text-dark mb-3">
                    Share your innovation ideas through our pipeline submission system.
                  </p>
                  <Link href="/pipeline" className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue">
                    Submit an Idea
                    <Send className="ml-2" size={14} />
                  </Link>
                </div>

                <div className="p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                  <h3 className="font-semibold text-text-dark mb-2">Partnership Inquiries</h3>
                  <p className="text-sm text-text-dark mb-3">
                    Interested in partnering with DAI? Reach out through our partnership request form.
                  </p>
                  <Link href="/partners" className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue">
                    Learn About Partnerships
                    <Send className="ml-2" size={14} />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

