import Link from 'next/link'
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-undp-dark-blue via-undp-dark-blue to-undp-blue/90 text-white mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(0,110,176,0.3),transparent)]"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          <div>
            <h3 className="font-header font-bold text-xl mb-4 bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
              UNDP Digital & AI Hub
            </h3>
            <p className="text-gray-200 text-sm leading-relaxed">
              A catalytic enabler of digital innovation and responsible AI to drive inclusive, sustainable development.
            </p>
          </div>
          
          <div>
            <h3 className="font-header font-bold text-lg mb-6">Contact</h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-start space-x-3 group">
                <MapPin size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform" />
                <span className="text-gray-200">UNDP Bangladesh Country Office</span>
              </div>
              <div className="flex items-start space-x-3 group">
                <Mail size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform" />
                <a href="mailto:info.bd@undp.org" className="text-gray-200 hover:text-white transition-colors">
                  info.bd@undp.org
                </a>
              </div>
              <div className="flex items-start space-x-3 group">
                <Phone size={18} className="mt-0.5 text-undp-blue group-hover:scale-110 transition-transform" />
                <span className="text-gray-200">+880 2 5566 7777</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-header font-bold text-lg mb-6">Links</h3>
            <div className="space-y-4 text-sm">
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
        
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-gray-300 text-sm">&copy; {new Date().getFullYear()} UNDP Bangladesh. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

