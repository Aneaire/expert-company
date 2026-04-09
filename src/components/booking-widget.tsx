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

  if (!bookingWidget && !isLoading) return null

  return (
    <section className={`py-16 sm:py-20 ${className}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-10 sm:mb-12"
        >
          {showBadge && (
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-brand" />
              <span className="text-sm font-medium text-brand uppercase tracking-widest">Book Now</span>
            </div>
          )}
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            {title}
            <span className="block text-brand">{subtitle}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-7xl mx-auto"
        >
          {isLoading ? (
            <div className={`border border-border ${noPaddingX ? 'p-0' : 'p-6 sm:p-12 lg:p-16'}`}>
              <div className="flex items-center justify-center py-16">
                <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin"></div>
              </div>
            </div>
          ) : (
            <div className={`border border-border ${noPaddingX ? 'p-0' : 'p-3 sm:p-6 lg:p-8'}`}>
              <div dangerouslySetInnerHTML={{ __html: bookingWidget }} />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
