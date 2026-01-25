'use client'

import { useState } from 'react'
import { ArrowLeft, Shield, User, Bell, Lock, Check } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '../../../contexts/AuthContext'
import PrivateRoute from '../../../components/PrivateRoute'
import TwoFASetup from '../../../components/TwoFASetup'

// Add the AdminUser interface
interface AdminUser {
  username?: string;
  email?: string;
  role?: string;
  twoFactorEnabled?: boolean;
}

export default function SettingsPage() {
  const { loading: authLoading } = useAuth()

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <PrivateRoute>
      <SettingsContent />
    </PrivateRoute>
  )
}

function SettingsContent() {
  const { user } = useAuth()
  const [show2FASetup, setShow2FASetup] = useState(false)
  const [userSettings, setUserSettings] = useState({
    emailNotifications: true,
    securityAlerts: true
  })

  const handleDisable2FA = async () => {
    if (confirm('Are you sure you want to disable 2FA? This will make your account less secure.')) {
      try {
        const token = localStorage.getItem('adminToken')
        const response = await fetch('http://localhost:5001/api/auth/2fa/disable', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        })
        const data = await response.json()
        
        if (data.success) {
          alert('2FA disabled successfully')
          window.location.reload()
        }
      } catch (error) {
        console.error('Error disabling 2FA:', error)
        alert('Failed to disable 2FA')
      }
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link href="/admin-dashboard" className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* Profile Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <User className="w-6 h-6 text-gray-500 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Profile Information</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
  type="text"
  value={(user as AdminUser | null)?.username || ''}
  disabled
  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
/>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role
                </label>
                <input
  type="text"
  value={(user as AdminUser | null)?.role || ''}
  disabled
  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-500"
/>
              </div>
            </div>
          </div>

          {/* Security Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-gray-500 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Security</h2>
            </div>
            
            <div className="space-y-4">
              {/* 2FA Status */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 text-blue-600 mr-3" />
                  <div>
                    <h3 className="font-medium text-gray-900">Two-Factor Authentication</h3>
                    <p className="text-sm text-gray-500">
  {(user as AdminUser | null)?.twoFactorEnabled 
    ? '2FA is enabled for your account' 
    : 'Add an extra layer of security to your account'
  }
</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  {(user as AdminUser | null)?.twoFactorEnabled ? (
                    <>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Check className="w-3 h-3 mr-1" />
                        Enabled
                      </span>
                      <button
                        onClick={handleDisable2FA}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Disable
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setShow2FASetup(true)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                    >
                      Enable 2FA
                    </button>
                  )}
                </div>
              </div>

              {/* Password Change */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <Lock className="w-5 h-5 text-gray-500 mr-3" />
                  <div>
                    <h3 className="font-medium text-gray-900">Password</h3>
                    <p className="text-sm text-gray-500">Last changed 3 days ago</p>
                  </div>
                </div>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Change Password
                </button>
              </div>
            </div>
          </div>

          {/* Notifications Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-6">
              <Bell className="w-6 h-6 text-gray-500 mr-3" />
              <h2 className="text-xl font-semibold text-gray-900">Notifications</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Email Notifications</h3>
                  <p className="text-sm text-gray-500">Receive email updates about your account</p>
                </div>
                <button
                  onClick={() => setUserSettings(prev => ({...prev, emailNotifications: !prev.emailNotifications}))}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    userSettings.emailNotifications ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      userSettings.emailNotifications ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">Security Alerts</h3>
                  <p className="text-sm text-gray-500">Get notified about important security events</p>
                </div>
                <button
                  onClick={() => setUserSettings(prev => ({...prev, securityAlerts: !prev.securityAlerts}))}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    userSettings.securityAlerts ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      userSettings.securityAlerts ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* 2FA Setup Modal */}
      {show2FASetup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <TwoFASetup 
            onComplete={() => setShow2FASetup(false)}
            onCancel={() => setShow2FASetup(false)}
          />
        </div>
      )}
    </div>
  )
}