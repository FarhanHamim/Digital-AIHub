'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, LogIn, User, ChevronDown } from 'lucide-react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/knowledge', label: 'Knowledge & Tools' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/projects', label: 'Projects' },
  { href: '/events', label: 'Events' },
  { href: '/request-support', label: 'Request Support', requireAuth: true },
]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // Check login state from localStorage on mount and route changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem('isLoggedIn')
      setIsLoggedIn(loginStatus === 'true')
    }
    
    checkLoginStatus()
    
    // Listen for storage changes (for cross-tab sync)
    window.addEventListener('storage', checkLoginStatus)
    
    // Listen for custom login/logout events (for same-tab updates)
    window.addEventListener('login', checkLoginStatus)
    window.addEventListener('logout', checkLoginStatus)
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus)
      window.removeEventListener('login', checkLoginStatus)
      window.removeEventListener('logout', checkLoginStatus)
    }
  }, [pathname]) // Re-check when pathname changes

  const handleLogout = () => {
    // Clear login state
    localStorage.removeItem('isLoggedIn')
    setIsLoggedIn(false)
    setProfileMenuOpen(false)
    setMobileMenuOpen(false)
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event('logout'))
    
    // Redirect to login page
    router.push('/login')
  }

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setProfileMenuOpen(false)
      }
    }

    if (profileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [profileMenuOpen])

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group flex-shrink-0">
            <div className="relative h-10 w-auto sm:h-12 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/UNDP_logo.svg/1011px-UNDP_logo.svg.png"
                alt="UNDP Logo"
                width={120}
                height={48}
                className="object-contain h-full w-auto"
                priority
                style={{ maxHeight: '48px', height: 'auto' }}
              />
            </div>
            <span className="font-header font-bold text-base sm:text-lg lg:text-xl bg-gradient-to-r from-undp-blue to-undp-dark-blue bg-clip-text text-transparent hidden sm:inline-block">
              Digital & AI Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              // Hide Request Support link if user is not logged in
              if (link.requireAuth && !isLoggedIn) {
                return null
              }
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 xl:px-5 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                      : 'text-text-dark hover:bg-undp-blue/10 hover:text-undp-blue hover:scale-105'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            {isLoggedIn ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className={`px-3 xl:px-5 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all duration-300 inline-flex items-center space-x-1 xl:space-x-2 whitespace-nowrap ${
                    pathname === '/dashboard'
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                      : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue shadow-md hover:shadow-lg hover:scale-105'
                  }`}
                >
                  <User size={14} className="xl:w-4 xl:h-4" />
                  <span className="hidden sm:inline">Profile</span>
                  <ChevronDown size={12} className={`transition-transform ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-text-dark hover:bg-undp-blue/10 hover:text-undp-blue transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/dashboard/edit-profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-text-dark hover:bg-undp-blue/10 hover:text-undp-blue transition-colors"
                    >
                      Edit Profile
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-text-dark hover:bg-undp-blue/10 hover:text-undp-blue transition-colors"
                    >
                      Settings
                    </Link>
                    <div className="border-t border-gray-200 my-2"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-undp-red hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className={`px-3 xl:px-5 py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all duration-300 inline-flex items-center space-x-1 xl:space-x-2 whitespace-nowrap ${
                  pathname === '/login'
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-lg scale-105'
                    : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue shadow-md hover:shadow-lg hover:scale-105'
                }`}
              >
                <LogIn size={14} className="xl:w-4 xl:h-4" />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-text-dark hover:bg-bg-light"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-1">
            {navLinks.map((link) => {
              // Hide Request Support link if user is not logged in
              if (link.requireAuth && !isLoggedIn) {
                return null
              }
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-md text-sm font-medium ${
                    isActive
                      ? 'bg-undp-blue text-white'
                      : 'text-text-dark hover:bg-bg-light'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            {isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 rounded-md text-sm font-semibold mt-2 ${
                    pathname === '/dashboard'
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                      : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                  }`}
                >
                  <span className="inline-flex items-center space-x-2">
                    <User size={16} />
                    <span>Dashboard</span>
                  </span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleLogout()
                  }}
                  className="block w-full text-left px-4 py-2 rounded-md text-sm font-semibold mt-2 text-undp-red hover:bg-red-50"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2 rounded-md text-sm font-semibold mt-2 ${
                  pathname === '/login'
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                    : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white'
                }`}
              >
                <span className="inline-flex items-center space-x-2">
                  <LogIn size={16} />
                  <span>Login</span>
                </span>
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

