'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'

interface BookingWidgetProps {
  title?: string
  subtitle?: string
  showBadge?: boolean
  className?: string
  noPaddingX?: boolean
}

export function BookingWidget({ 
  title = "Schedule Your",
  subtitle = "Consultation",
  showBadge = true,
  className = "",
  noPaddingX = false
}: BookingWidgetProps) {
  const [bookingWidget, setBookingWidget] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchBookingWidget()
  }, [])

  const fetchBookingWidget = async () => {
    try {
      const response = await fetch('/api/settings/booking-widget')
      const data = await response.json()
      if (data.success && data.value) {
        setBookingWidget(data.value)
      }
    } catch (error) {
      console.error('Failed to fetch booking widget:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!bookingWidget && !isLoading) {
    return null
  }

  return (
    <section className={`py-8 sm:py-12 lg:py-16 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-8 sm:mb-12"
        >
          {showBadge && (
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              Book Now
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
            {title}
            <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              {subtitle}
            </span>
          </h2>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {isLoading ? (
              <div className={`bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10 ${noPaddingX ? 'p-0' : 'p-6 sm:p-12 lg:p-16'} shadow-2xl`}>
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
              </div>
            </div>
          ) : (
              <div className={`bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10 ${noPaddingX ? 'p-0' : 'p-3 sm:p-6 lg:p-8'} shadow-2xl`}>
              <div dangerouslySetInnerHTML={{ __html: bookingWidget }} />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
