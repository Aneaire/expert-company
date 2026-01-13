'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Settings, Save, CheckCircle, AlertCircle, Eye } from 'lucide-react'

export default function ConfigurationPage() {
  const [bookingWidget, setBookingWidget] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    loadSettings()
  }, [])

  const loadSettings = async () => {
    try {
      const response = await fetch('/api/settings/booking-widget')
      const data = await response.json()
      if (data.success && data.value) {
        setBookingWidget(data.value)
      }
    } catch (error) {
      console.error('Failed to load settings:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setSaveStatus('idle')

    try {
      const response = await fetch('/api/settings/booking-widget', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value: bookingWidget })
      })

      const data = await response.json()
      
      if (data.success) {
        setSaveStatus('success')
        setTimeout(() => setSaveStatus('idle'), 3000)
      } else {
        setSaveStatus('error')
        setTimeout(() => setSaveStatus('idle'), 3000)
      }
    } catch (error) {
      console.error('Failed to save settings:', error)
      setSaveStatus('error')
      setTimeout(() => setSaveStatus('idle'), 3000)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                <Settings className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white">
                Site Configuration
              </h1>
            </div>
            <p className="text-gray-400 text-lg ml-14">
              Manage your site settings and configurations
            </p>
          </div>

          <div className="grid gap-6 lg:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="bg-slate-800/30 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-xl text-white">Zoho Booking Widget</CardTitle>
                      <CardDescription className="text-gray-400">
                        Configure the booking widget that appears on the contact page
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowPreview(!showPreview)}
                        className="border-white/20 text-white hover:bg-white/10"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        {showPreview ? 'Hide Preview' : 'Show Preview'}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {isLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="bookingWidget" className="text-white">Widget Embed Code</Label>
                        <Textarea
                          id="bookingWidget"
                          value={bookingWidget}
                          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setBookingWidget(e.target.value)}
                          placeholder="<iframe width='100%' height='750px' src='https://...' />"
                          className="min-h-[200px] bg-slate-900/50 border-white/20 text-white text-sm font-mono"
                        />
                        <p className="text-xs text-gray-400">
                          Paste the iframe embed code from Zoho Bookings here. This widget will be displayed on the contact page.
                        </p>
                      </div>

                      {showPreview && bookingWidget && (
                        <div className="space-y-2">
                          <Label className="text-white">Widget Preview</Label>
                          <div className="bg-slate-900/50 border border-white/20 rounded-lg p-4">
                            <div
                              className="text-sm text-gray-300"
                              dangerouslySetInnerHTML={{ __html: bookingWidget }}
                            />
                          </div>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-4">
                        <div className="flex items-center gap-2">
                          {saveStatus === 'success' && (
                            <span className="flex items-center text-emerald-400 text-sm">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Saved successfully
                            </span>
                          )}
                          {saveStatus === 'error' && (
                            <span className="flex items-center text-red-400 text-sm">
                              <AlertCircle className="w-4 h-4 mr-1" />
                              Failed to save
                            </span>
                          )}
                        </div>
                        <Button
                          onClick={handleSave}
                          disabled={isSaving}
                          className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white"
                        >
                          {isSaving ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-4 h-4 mr-2" />
                              Save Changes
                            </>
                          )}
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                  <Settings className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Configuration Help
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed mb-3">
                    This widget will appear on the contact page below the consultation types section. Make sure to use a responsive iframe code from Zoho Bookings.
                  </p>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• The widget should have width=&apos;100%&apos; for proper responsiveness</li>
                    <li>• Recommended height is between 600-800px</li>
                    <li>• Changes are reflected immediately on the contact page</li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
