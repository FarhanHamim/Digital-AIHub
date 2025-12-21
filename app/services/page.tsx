'use client'

import Link from 'next/link'
import { services, products } from '@/data/services'
import { ArrowRight, Users, Clock, FileText, CheckCircle, Package, Wrench, Download } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Services() {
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
            <span className="gradient-text">Services & Products</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-text-dark max-w-3xl mx-auto leading-relaxed px-4">
            Comprehensive digital innovation services and reusable products to support government and UNDP initiatives.
          </p>
        </motion.div>

        {/* Services Section */}
        <section className="mb-20">
          <div className="flex items-center space-x-3 mb-8">
            <Wrench className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Services
            </h2>
          </div>
          <p className="text-text-dark mb-8 max-w-3xl">
            What we do: Advisory, design, development, and support services for digital transformation.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Users size={16} className="text-undp-blue" />
                      <span className="text-sm font-semibold text-text-dark">Who it's for:</span>
                    </div>
                    <div className="flex flex-wrap gap-2 ml-6">
                      {service.whoFor.map((audience, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-3 py-1 rounded-lg"
                        >
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText size={16} className="text-undp-blue" />
                      <span className="text-sm font-semibold text-text-dark">Typical outputs:</span>
                    </div>
                    <ul className="ml-6 space-y-1">
                      {service.typicalOutputs.map((output, idx) => (
                        <li key={idx} className="text-sm text-text-dark flex items-start">
                          <span className="text-undp-blue mr-2">•</span>
                          <span>{output}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Clock size={16} className="text-undp-blue" />
                        <span className="text-xs font-semibold text-text-dark">Timebox:</span>
                      </div>
                      <p className="text-sm text-text-dark ml-6">{service.engagementTimebox}</p>
                    </div>
                  </div>
                </div>

                {service.sampleDeliverables && (
                  <div className="mb-6 p-4 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                    <p className="text-xs font-semibold text-text-dark mb-2">Sample deliverables:</p>
                    <div className="flex flex-wrap gap-2">
                      {service.sampleDeliverables.map((deliverable, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-white px-2 py-1 rounded text-text-dark border border-gray-200"
                        >
                          {deliverable}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href="/request-support"
                  className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                >
                  Request this service
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Products Section */}
        <section>
          <div className="flex items-center space-x-3 mb-8">
            <Package className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Products & Toolkits
            </h2>
          </div>
          <p className="text-text-dark mb-8 max-w-3xl">
            What we provide: Reusable tools, templates, and modules for rapid digital service development.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card-modern group"
              >
                <h3 className="font-header text-xl font-bold text-undp-dark-blue mb-3 group-hover:text-undp-blue transition-colors">
                  {product.title}
                </h3>
                <p className="text-text-dark mb-6 leading-relaxed text-sm">
                  {product.description}
                </p>

                <div className="space-y-3 mb-6">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <Users size={14} className="text-undp-blue" />
                      <span className="text-xs font-semibold text-text-dark">For:</span>
                    </div>
                    <div className="flex flex-wrap gap-1 ml-5">
                      {product.whoFor.slice(0, 2).map((audience, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gradient-to-r from-undp-blue/20 to-undp-dark-blue/20 text-undp-blue px-2 py-1 rounded"
                        >
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <Clock size={14} className="text-undp-blue" />
                      <span className="text-xs font-semibold text-text-dark">Access:</span>
                    </div>
                    <p className="text-xs text-text-dark ml-5">{product.engagementTimebox}</p>
                  </div>
                </div>

                {product.sampleDeliverables && (
                  <div className="mb-4 p-3 bg-gradient-to-br from-undp-blue/5 to-undp-dark-blue/5 rounded-lg">
                    <p className="text-xs font-semibold text-text-dark mb-1">Includes:</p>
                    <div className="flex flex-wrap gap-1">
                      {product.sampleDeliverables.slice(0, 2).map((item, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-white px-2 py-0.5 rounded text-text-dark border border-gray-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <Link
                  href="/request-support"
                  className="inline-flex items-center text-sm font-semibold text-undp-blue hover:text-undp-dark-blue group-hover:gap-2 transition-all"
                >
                  Request access
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Downloadable Service Brochures */}
        <section className="mt-20">
          <div className="flex items-center space-x-3 mb-8">
            <Download className="text-undp-blue" size={32} />
            <h2 className="font-header text-3xl font-bold text-undp-dark-blue">
              Download Service Brochures
            </h2>
          </div>
          <p className="text-text-dark mb-8 max-w-3xl">
            Download detailed brochures about our services and capabilities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href="/demo-files/responsible-ai-framework.pdf"
              download
              className="flex items-center space-x-3 p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-undp-blue transition-all group"
            >
              <FileText className="text-undp-blue group-hover:scale-110 transition-transform" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">AI & Innovation Services</p>
                <p className="text-xs text-gray-600">PDF • 3.2 MB</p>
              </div>
              <Download className="text-undp-blue" size={18} />
            </a>
            <a
              href="/demo-files/dpi-mapping-methodology.pdf"
              download
              className="flex items-center space-x-3 p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-undp-blue transition-all group"
            >
              <FileText className="text-undp-blue group-hover:scale-110 transition-transform" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">Data Governance & DPI</p>
                <p className="text-xs text-gray-600">PDF • 2.1 MB</p>
              </div>
              <Download className="text-undp-blue" size={18} />
            </a>
            <a
              href="/demo-files/digital-service-design-toolkit.pdf"
              download
              className="flex items-center space-x-3 p-4 bg-white rounded-lg border-2 border-gray-200 hover:border-undp-blue transition-all group"
            >
              <FileText className="text-undp-blue group-hover:scale-110 transition-transform" size={24} />
              <div className="flex-1">
                <p className="font-semibold text-text-dark group-hover:text-undp-blue transition-colors">Service Design & Development</p>
                <p className="text-xs text-gray-600">PDF • 4.5 MB</p>
              </div>
              <Download className="text-undp-blue" size={18} />
            </a>
          </div>
        </section>
      </div>
    </div>
  )
}

