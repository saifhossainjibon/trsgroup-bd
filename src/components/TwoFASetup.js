'use client'

import { useState } from 'react'
import { Shield, Download, Copy } from 'lucide-react'
import Image from 'next/image'
export default function TwoFASetup({ onComplete, onCancel }) {
  const [step, setStep] = useState(1)
  const [qrCode, setQrCode] = useState('')
  const [secret, setSecret] = useState('')
  const [token, setToken] = useState('')
  const [loading, setLoading] = useState(false)
  const [backupCodes, setBackupCodes] = useState([])

  const generate2FA = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch('http://localhost:5001/api/auth/2fa/generate', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })
      const data = await response.json()
      
      if (data.success) {
        setQrCode(data.data.qrCode)
        setSecret(data.data.secret)
        setStep(2)
      }
    } catch (error) {
      console.error('Error generating 2FA:', error)
    } finally {
      setLoading(false)
    }
  }

  const verify2FA = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem('adminToken')
      const response = await fetch('http://localhost:5001/api/auth/2fa/verify', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ token })
      })
      const data = await response.json()
      
      if (data.success) {
        setBackupCodes(data.data.backupCodes)
        setStep(3)
      }
    } catch (error) {
      console.error('Error verifying 2FA:', error)
    } finally {
      setLoading(false)
    }
  }

  const downloadBackupCodes = () => {
    const codesText = backupCodes.map(code => code.code).join('\n')
    const blob = new Blob([codesText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'trs-group-backup-codes.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  if (step === 1) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md">
        <div className="text-center mb-6">
          <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">Enable Two-Factor Authentication</h2>
          <p className="text-gray-600 mt-2">Add an extra layer of security to your account</p>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-gray-600">
            You&apos;ll need to scan a QR code with an authenticator app like Google Authenticator or Authy.
          </p>
          
          <div className="flex space-x-3">
            <button
              onClick={generate2FA}
              disabled={loading}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Get Started'}
            </button>
            <button
              onClick={onCancel}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (step === 2) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Scan QR Code</h2>
        </div>
        
        <div className="space-y-4">
          <div className="text-center">

            
<Image 
  src={qrCode} 
  alt="QR Code for 2FA" 
  width={200} 
  height={200}
  className="mx-auto"
/>

            <p className="text-sm text-gray-600 mt-2">Scan this QR code with your authenticator app</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Or enter this code manually:
            </label>
            <div className="flex items-center space-x-2">
              <code className="flex-1 bg-gray-100 p-2 rounded text-sm font-mono">{secret}</code>
              <button
                onClick={() => navigator.clipboard.writeText(secret)}
                className="p-2 text-gray-600 hover:text-gray-800"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter verification code:
            </label>
            <input
              type="text"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              placeholder="000000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              maxLength={6}
            />
          </div>

          <div className="flex space-x-3">
            <button
              onClick={verify2FA}
              disabled={loading || token.length !== 6}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify & Enable'}
            </button>
            <button
              onClick={() => setStep(1)}
              className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (step === 3) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md">
        <div className="text-center mb-6">
          <Shield className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900">2FA Enabled Successfully!</h2>
          <p className="text-gray-600 mt-2">Save your backup codes in a secure location</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 mb-2">Important!</h3>
            <p className="text-sm text-yellow-700">
              These backup codes can be used to access your account if you lose your authenticator device. 
              Each code can only be used once.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {backupCodes.map((code, index) => (
              <code key={index} className="bg-gray-100 p-2 rounded text-sm font-mono text-center">
                {code.code}
              </code>
            ))}
          </div>

          <div className="flex space-x-3">
            <button
              onClick={downloadBackupCodes}
              className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Codes
            </button>
            <button
              onClick={onComplete}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Finish
            </button>
          </div>
        </div>
      </div>
    )
  }
}