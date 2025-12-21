import Link from 'next/link'
import NewsletterSubscription from './NewsletterSubscription'
import { Mail, Phone, MapPin, ExternalLink, Users, Shield, FileText, Accessibility, Network } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-undp-dark-blue via-undp-dark-blue to-undp-blue/90 text-white mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,110,176,0.3),transparent)]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="font-header font-bold text-xl mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              UNDP Digital & AI Hub
            </h3>
            <p className="text-gray-200 text-sm leading-relaxed mb-4">
              A catalytic enabler of digital innovation and responsible AI to drive inclusive, sustainable development.
            </p>
            <Link href="/about" className="text-gray-200 hover:text-white text-sm inline-flex items-center transition-colors">
              Learn more about DAI
              <ExternalLink className="ml-1" size={14} />
            </Link>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-header font-bold text-lg mb-6">Quick Links</h3>
            <div className="space-y-3 text-sm">
              <Link href="/services" className="block text-gray-200 hover:text-white transition-colors">
                Services & Products
              </Link>
              <Link href="/portfolio" className="block text-gray-200 hover:text-white transition-colors">
                Portfolio
              </Link>
              <Link href="/achievements" className="block text-gray-200 hover:text-white transition-colors">
                Achievements
              </Link>
              <Link href="/learning" className="block text-gray-200 hover:text-white transition-colors">
                Learning
              </Link>
              <Link href="/partners" className="block text-gray-200 hover:text-white transition-colors">
                Partners
              </Link>
              <Link href="/request-support" className="block text-gray-200 hover:text-white transition-colors">
                Request Support
              </Link>
            </div>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="font-header font-bold text-lg mb-6">Contact & Legal</h3>
            <div className="space-y-4 text-sm mb-6">
              <div className="flex items-start space-x-3 group">
                <MapPin size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-gray-200">UNDP Bangladesh Country Office</span>
              </div>
              <div className="flex items-start space-x-3 group">
                <Mail size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform flex-shrink-0" />
                <a href="mailto:info.bd@undp.org" className="text-gray-200 hover:text-white transition-colors">
                  info.bd@undp.org
                </a>
              </div>
              <div className="flex items-start space-x-3 group">
                <Phone size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform flex-shrink-0" />
                <span className="text-gray-200">+880 2 5566 7777</span>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <Link href="/about/team" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors">
                <Users size={14} />
                <span>Team Directory</span>
              </Link>
              <Link href="/privacy" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors">
                <Shield size={14} />
                <span>Privacy Policy</span>
              </Link>
              <Link href="/terms" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors">
                <FileText size={14} />
                <span>Terms of Use</span>
              </Link>
              <Link href="/accessibility" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors">
                <Accessibility size={14} />
                <span>Accessibility</span>
              </Link>
              <Link href="/sitemap" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors">
                <Network size={14} />
                <span>Sitemap</span>
              </Link>
            </div>
          </div>
          
          {/* Subscribe & External Links */}
          <div>
            <h3 className="font-header font-bold text-lg mb-6">Stay Connected</h3>
            <div className="space-y-4 mb-6">
              <p className="text-gray-200 text-sm mb-3">Subscribe to our newsletter for updates</p>
              <NewsletterSubscription variant="compact" />
            </div>
            <div className="space-y-3 text-sm">
              <Link href="https://www.undp.org/bangladesh" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-all group">
                <span>UNDP Bangladesh</span>
                <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="https://www.undp.org" className="flex items-center space-x-2 text-gray-200 hover:text-white transition-all group">
                <span>UNDP Global</span>
                <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-300 text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} UNDP Bangladesh. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <span>Digital & AI Hub</span>
              <span className="hidden sm:inline">•</span>
              <span>Bangladesh</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
