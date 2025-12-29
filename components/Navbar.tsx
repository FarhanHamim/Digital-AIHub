'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Menu, X, LogIn, User, ChevronDown, Shield } from 'lucide-react'
import SiteSearch from './SiteSearch'
import { isAdminLoggedIn, getAdminUser, logoutAdmin } from '@/lib/adminUtils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About DAI' },
  { href: '/services', label: 'Services & Products' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/media-events', label: 'Media & Events' },
  { href: '/learning', label: 'Learning' },
  { href: '/partners', label: 'Partners' },
  { href: '/clients', label: 'Current Clients' },
  { href: '/pipeline', label: 'Innovation Pipeline' },
  { href: '/request-support', label: 'Request Support' },
] as const

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)
  const [adminUser, setAdminUser] = useState<any>(null)

  // Check login state from localStorage on mount and route changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const loginStatus = localStorage.getItem('isLoggedIn')
      setIsLoggedIn(loginStatus === 'true')
      
      // Check admin login status
      const adminLoggedIn = isAdminLoggedIn()
      setIsAdmin(adminLoggedIn)
      if (adminLoggedIn) {
        setAdminUser(getAdminUser())
      } else {
        setAdminUser(null)
      }
    }
    
    checkLoginStatus()
    
    // Listen for storage changes (for cross-tab sync)
    window.addEventListener('storage', checkLoginStatus)
    
    // Listen for custom login/logout events (for same-tab updates)
    window.addEventListener('login', checkLoginStatus)
    window.addEventListener('logout', checkLoginStatus)
    
    // Listen for admin login/logout events
    window.addEventListener('adminLogin', checkLoginStatus)
    window.addEventListener('adminLogout', checkLoginStatus)
    
    return () => {
      window.removeEventListener('storage', checkLoginStatus)
      window.removeEventListener('login', checkLoginStatus)
      window.removeEventListener('logout', checkLoginStatus)
      window.removeEventListener('adminLogin', checkLoginStatus)
      window.removeEventListener('adminLogout', checkLoginStatus)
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

  const handleAdminLogout = () => {
    logoutAdmin()
    setIsAdmin(false)
    setAdminUser(null)
    setProfileMenuOpen(false)
    setMobileMenuOpen(false)
    
    // Dispatch custom event
    window.dispatchEvent(new Event('adminLogout'))
    
    // Redirect to home page
    router.push('/')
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
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-md">
      <div className="w-full mx-auto px-2 sm:px-3 lg:px-4">
        <div className="flex justify-between items-center h-16 lg:h-18 gap-1.5 lg:gap-2">
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-1.5 sm:space-x-2 group flex-shrink-0 z-10">
            <div className="relative h-8 w-auto sm:h-9 lg:h-10 flex items-center justify-center group-hover:opacity-90 transition-opacity duration-200">
              <Image
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/UNDP_logo.svg/1011px-UNDP_logo.svg.png"
                alt="UNDP Logo"
                width={90}
                height={36}
                className="object-contain h-full w-auto max-h-[36px] lg:max-h-[40px]"
                priority
                sizes="(max-width: 640px) 80px, 90px"
              />
            </div>
            <span className="font-header font-bold text-xs sm:text-sm lg:text-base bg-gradient-to-r from-undp-blue to-undp-dark-blue bg-clip-text text-transparent hidden sm:inline-block whitespace-nowrap">
              Digital & AI Hub
            </span>
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center flex-1 justify-center min-w-0 mx-2">
            <nav className="flex items-center gap-0.5 xl:gap-1 w-full justify-center" aria-label="Main navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-2 xl:px-2.5 py-2 rounded-md text-[11px] xl:text-xs font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-sm'
                        : 'text-gray-700 hover:text-undp-blue hover:bg-undp-blue/5 active:bg-undp-blue/10'
                    }`}
                    title={link.label}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-1 flex-shrink-0">
            <SiteSearch />
            {isAdmin ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className={`px-2.5 py-2 rounded-md text-[11px] xl:text-xs font-semibold transition-all duration-200 inline-flex items-center gap-1 whitespace-nowrap ${
                    pathname === '/admin'
                      ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md'
                      : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-600 shadow-sm hover:shadow-md'
                  }`}
                >
                  <Shield size={14} />
                  <span>Admin</span>
                  <ChevronDown size={12} className={`transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-200 py-1.5 z-50">
                    <div className="px-4 py-2.5 border-b border-gray-200">
                      <p className="text-xs font-semibold text-gray-500 uppercase">Admin Panel</p>
                      <p className="text-sm text-gray-700 mt-1">{adminUser?.name || 'Admin'}</p>
                    </div>
                    <Link
                      href="/admin"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                      Admin Dashboard
                    </Link>
                    <div className="border-t border-gray-200 my-1.5"></div>
                    <button
                      onClick={handleAdminLogout}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Logout Admin
                    </button>
                  </div>
                )}
              </div>
            ) : isLoggedIn ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className={`px-2.5 py-2 rounded-md text-[11px] xl:text-xs font-semibold transition-all duration-200 inline-flex items-center gap-1 whitespace-nowrap ${
                    pathname === '/dashboard'
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-md'
                      : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue shadow-sm hover:shadow-md'
                  }`}
                >
                  <User size={14} />
                  <span>Profile</span>
                  <ChevronDown size={12} className={`transition-transform duration-200 ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-lg shadow-lg border border-gray-200 py-1.5 z-50">
                    <Link
                      href="/dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-undp-blue/5 hover:text-undp-blue transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link
                      href="/dashboard/edit-profile"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-undp-blue/5 hover:text-undp-blue transition-colors"
                    >
                      Edit Profile
                    </Link>
                    <Link
                      href="/dashboard/settings"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-undp-blue/5 hover:text-undp-blue transition-colors"
                    >
                      Settings
                    </Link>
                    <div className="border-t border-gray-200 my-1.5"></div>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className={`px-2.5 py-2 rounded-md text-[11px] xl:text-xs font-semibold transition-all duration-200 inline-flex items-center gap-1 whitespace-nowrap ${
                  pathname === '/login'
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-md'
                    : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue shadow-sm hover:shadow-md'
                }`}
              >
                <LogIn size={14} />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2.5 rounded-md text-gray-700 hover:bg-gray-100 active:bg-gray-200 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center transition-colors duration-200"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} className="text-gray-700" /> : <Menu size={24} className="text-gray-700" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-2 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-gray-200 mt-1">
            <div className="px-2 mb-3 pt-2">
              <SiteSearch />
            </div>
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-medium transition-all duration-200 min-h-[44px] flex items-center ${
                    isActive
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-sm'
                      : 'text-gray-700 hover:bg-gray-50 active:bg-undp-blue/10'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
            {isAdmin ? (
              <>
                <Link
                  href="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-semibold mt-2 min-h-[44px] flex items-center transition-all duration-200 ${
                    pathname === '/admin'
                      ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-sm'
                      : 'bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield size={16} />
                    <span>Admin Panel</span>
                  </span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleAdminLogout()
                  }}
                  className="block w-full text-left px-4 py-3 rounded-md text-sm font-semibold mt-2 text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors duration-200 min-h-[44px] flex items-center"
                >
                  Logout Admin
                </button>
              </>
            ) : isLoggedIn ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-3 rounded-md text-sm font-semibold mt-2 min-h-[44px] flex items-center transition-all duration-200 ${
                    pathname === '/dashboard'
                      ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-sm'
                      : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <User size={16} />
                    <span>Dashboard</span>
                  </span>
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    handleLogout()
                  }}
                  className="block w-full text-left px-4 py-3 rounded-md text-sm font-semibold mt-2 text-red-600 hover:bg-red-50 active:bg-red-100 transition-colors duration-200 min-h-[44px] flex items-center"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-md text-sm font-semibold mt-2 min-h-[44px] flex items-center transition-all duration-200 ${
                  pathname === '/login'
                    ? 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white shadow-sm'
                    : 'bg-gradient-to-r from-undp-blue to-undp-dark-blue text-white hover:from-undp-dark-blue hover:to-undp-blue'
                }`}
              >
                <span className="inline-flex items-center gap-2">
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

