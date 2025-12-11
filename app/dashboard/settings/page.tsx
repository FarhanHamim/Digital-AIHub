'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Bell, 
  Lock, 
  Globe, 
  Mail, 
  Shield, 
  Eye, 
  EyeOff,
  ArrowLeft,
  Save,
  CheckCircle
} from 'lucide-react'
import Link from 'next/link'

export default function Settings() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  const [settings, setSettings] = useState({
    emailNotifications: true,
    eventReminders: true,
    resourceUpdates: true,
    newsletter: false,
    language: 'en',
    timezone: 'Asia/Dhaka',
  })

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState<{
    currentPassword?: string
    newPassword?: string
    confirmPassword?: string
  }>({})

  const [successMessage, setSuccessMessage] = useState('')

  // Load settings from localStorage on mount
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn')
    if (isLoggedIn !== 'true') {
      router.push('/login')
      return
    }

    const storedSettings = localStorage.getItem('userSettings')
    if (storedSettings) {
      try {
        const parsed = JSON.parse(storedSettings)
        setSettings({ ...settings, ...parsed })
      } catch (error) {
        console.error('Error parsing settings:', error)
      }
    }
  }, [router])

  const handleSettingChange = (key: string, value: boolean | string) => {
    setSettings({
      ...settings,
      [key]: value,
    })
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswordData({
      ...passwordData,
      [e.target.name]: e.target.value,
    })
    // Clear error when user starts typing
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({
        ...errors,
        [e.target.name]: undefined,
      })
    }
  }

  const validatePasswordForm = () => {
    const newErrors: typeof errors = {}

    if (!passwordData.currentPassword) {
      newErrors.currentPassword = 'Current password is required'
    }

    if (!passwordData.newPassword) {
      newErrors.newPassword = 'New password is required'
    } else if (passwordData.newPassword.length < 8) {
      newErrors.newPassword = 'Password must be at least 8 characters'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(passwordData.newPassword)) {
      newErrors.newPassword = 'Password must contain uppercase, lowercase, and number'
    }

    if (!passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (passwordData.newPassword !== passwordData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSaveSettings = async () => {
    setIsSubmitting(true)
    
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      localStorage.setItem('userSettings', JSON.stringify(settings))
      setSuccessMessage('Settings saved successfully!')
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      console.error('Error saving settings:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validatePasswordForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setSuccessMessage('Password changed successfully!')
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (error) {
      console.error('Error changing password:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen section-padding bg-gradient-to-br from-bg-light via-white to-bg-light">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <Link
            href="/dashboard"
            className="inline-flex items-center space-x-2 text-undp-blue hover:text-undp-dark-blue mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            <span className="font-semibold">Back to Dashboard</span>
          </Link>
          <h1 className="font-header text-3xl sm:text-4xl md:text-5xl font-extrabold mb-2">
            <span className="gradient-text">Settings</span>
          </h1>
          <p className="text-base sm:text-lg text-text-dark">
            Manage your account settings and preferences
          </p>
        </motion.div>

        {/* Success Message */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center space-x-3"
          >
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-green-800 font-semibold">{successMessage}</span>
          </motion.div>
        )}

        <div className="space-y-6">
          {/* Notification Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card-modern"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Bell className="text-undp-blue" size={24} />
              <h2 className="font-header text-xl font-bold text-undp-dark-blue">
                Notification Preferences
              </h2>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Mail className="text-undp-blue" size={20} />
                  <div>
                    <p className="font-semibold text-text-dark">Email Notifications</p>
                    <p className="text-sm text-gray-500">Receive email updates about your account</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.emailNotifications}
                  onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                  className="w-5 h-5 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Bell className="text-undp-blue" size={20} />
                  <div>
                    <p className="font-semibold text-text-dark">Event Reminders</p>
                    <p className="text-sm text-gray-500">Get notified about upcoming events</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.eventReminders}
                  onChange={(e) => handleSettingChange('eventReminders', e.target.checked)}
                  className="w-5 h-5 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Mail className="text-undp-blue" size={20} />
                  <div>
                    <p className="font-semibold text-text-dark">Resource Updates</p>
                    <p className="text-sm text-gray-500">Notifications when new resources are added</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.resourceUpdates}
                  onChange={(e) => handleSettingChange('resourceUpdates', e.target.checked)}
                  className="w-5 h-5 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
              </label>

              <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <Mail className="text-undp-blue" size={20} />
                  <div>
                    <p className="font-semibold text-text-dark">Newsletter</p>
                    <p className="text-sm text-gray-500">Receive monthly newsletter updates</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.newsletter}
                  onChange={(e) => handleSettingChange('newsletter', e.target.checked)}
                  className="w-5 h-5 text-undp-blue border-gray-300 rounded focus:ring-undp-blue"
                />
              </label>
            </div>

            <button
              onClick={handleSaveSettings}
              disabled={isSubmitting}
              className="btn-primary mt-6 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              <span>Save Notification Settings</span>
            </button>
          </motion.div>

          {/* Language & Region */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-modern"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Globe className="text-undp-blue" size={24} />
              <h2 className="font-header text-xl font-bold text-undp-dark-blue">
                Language & Region
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="language" className="block text-sm font-semibold text-text-dark mb-2">
                  Language
                </label>
                <select
                  id="language"
                  value={settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                  className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all text-base"
                >
                  <option value="en">English</option>
                  <option value="bn">বাংলা (Bengali)</option>
                  <option value="es">Español</option>
                  <option value="fr">Français</option>
                </select>
              </div>

              <div>
                <label htmlFor="timezone" className="block text-sm font-semibold text-text-dark mb-2">
                  Timezone
                </label>
                <select
                  id="timezone"
                  value={settings.timezone}
                  onChange={(e) => handleSettingChange('timezone', e.target.value)}
                  className="w-full px-4 py-3 bg-white/90 backdrop-blur-sm border-2 border-gray-200 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 focus:ring-undp-blue focus:border-undp-blue shadow-md transition-all text-base"
                >
                  <option value="Asia/Dhaka">Asia/Dhaka (GMT+6)</option>
                  <option value="UTC">UTC (GMT+0)</option>
                  <option value="America/New_York">America/New_York (GMT-5)</option>
                  <option value="Europe/London">Europe/London (GMT+0)</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleSaveSettings}
              disabled={isSubmitting}
              className="btn-primary mt-6 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              <span>Save Language Settings</span>
            </button>
          </motion.div>

          {/* Change Password */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card-modern"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Lock className="text-undp-blue" size={24} />
              <h2 className="font-header text-xl font-bold text-undp-dark-blue">
                Change Password
              </h2>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label htmlFor="currentPassword" className="block text-sm font-semibold text-text-dark mb-2">
                  Current Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showCurrentPassword ? 'text' : 'password'}
                    id="currentPassword"
                    name="currentPassword"
                    value={passwordData.currentPassword}
                    onChange={handlePasswordChange}
                    className={`w-full pl-12 pr-12 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                      errors.currentPassword
                        ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                        : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                    } shadow-md`}
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-undp-blue transition-colors"
                  >
                    {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.currentPassword && (
                  <p className="mt-2 text-sm text-undp-red">{errors.currentPassword}</p>
                )}
              </div>

              <div>
                <label htmlFor="newPassword" className="block text-sm font-semibold text-text-dark mb-2">
                  New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    id="newPassword"
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordChange}
                    className={`w-full pl-12 pr-12 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                      errors.newPassword
                        ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                        : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                    } shadow-md`}
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-undp-blue transition-colors"
                  >
                    {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.newPassword && (
                  <p className="mt-2 text-sm text-undp-red">{errors.newPassword}</p>
                )}
                <p className="mt-2 text-xs text-text-dark">
                  Must be at least 8 characters with uppercase, lowercase, and number
                </p>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-text-dark mb-2">
                  Confirm New Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordChange}
                    className={`w-full pl-12 pr-12 py-3 sm:py-4 bg-white/90 backdrop-blur-sm border-2 rounded-lg sm:rounded-xl focus:outline-none focus:ring-2 transition-all text-base ${
                      errors.confirmPassword
                        ? 'border-undp-red focus:ring-undp-red focus:border-undp-red'
                        : 'border-gray-200 focus:ring-undp-blue focus:border-undp-blue'
                    } shadow-md`}
                    placeholder="Confirm new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-undp-blue transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-undp-red">{errors.confirmPassword}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Changing password...</span>
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    <span>Change Password</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Privacy & Security */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card-modern"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="text-undp-blue" size={24} />
              <h2 className="font-header text-xl font-bold text-undp-dark-blue">
                Privacy & Security
              </h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-50">
                <p className="font-semibold text-text-dark mb-2">Account Security</p>
                <p className="text-sm text-gray-600 mb-4">
                  Your account is secured with industry-standard encryption. We recommend enabling two-factor authentication for additional security.
                </p>
                <button className="btn-secondary text-sm">
                  Enable Two-Factor Authentication
                </button>
              </div>

              <div className="p-4 rounded-lg bg-gray-50">
                <p className="font-semibold text-text-dark mb-2">Data Privacy</p>
                <p className="text-sm text-gray-600 mb-4">
                  We respect your privacy and handle your data according to UNDP's privacy policy. Your information is never shared with third parties.
                </p>
                <Link href="/privacy" className="text-sm font-semibold text-undp-blue hover:text-undp-dark-blue">
                  View Privacy Policy →
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

