"use client"

import { useState, use } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { 
  Calendar, 
  Clock, 
  CheckCircle, 
  ArrowLeft, 
  Mail, 
  Globe,
  Loader2,
  PartyPopper
} from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { useMutation } from "convex/react"
import { api } from "../../../../../convex/_generated/api"

// Consultation types data
const consultationTypes: Record<string, {
  id: string
  title: string
  framework: string
  duration: string
  description: string
  idealFor: string[]
  outcomes: string[]
}> = {
  transformation: {
    id: "transformation",
    title: "Business Transformation Call",
    framework: "OPS Architect™",
    duration: "45 minutes",
    description: "Perfect for businesses looking to streamline operations and automate processes",
    idealFor: ["Manufacturing", "Logistics", "Operations", "Process-heavy businesses"],
    outcomes: ["Process mapping", "Automation roadmap", "ROI analysis", "Implementation timeline"]
  },
  marketing: {
    id: "marketing",
    title: "Digital Marketing Strategy",
    framework: "GrowthEngine™",
    duration: "60 minutes",
    description: "Comprehensive marketing strategy session for scaling your customer acquisition",
    idealFor: ["E-commerce", "SaaS", "Service businesses", "Startups"],
    outcomes: ["Growth strategy", "Channel recommendations", "Budget planning", "Competitive analysis"]
  },
  ecommerce: {
    id: "ecommerce",
    title: "E-commerce Strategy Call",
    framework: "EcomAscend™",
    duration: "45 minutes",
    description: "Specialized consultation for online stores looking to increase revenue and conversion",
    idealFor: ["Shopify stores", "Amazon sellers", "Multi-channel retailers"],
    outcomes: ["Revenue optimization", "Conversion audit", "Platform strategy", "Marketing funnel"]
  },
  staffing: {
    id: "staffing",
    title: "Talent Discovery Call",
    framework: "TeamBolt™",
    duration: "30 minutes",
    description: "Find the perfect remote talent solution for your growing business needs",
    idealFor: ["Agencies", "Tech companies", "Growing businesses", "Startups"],
    outcomes: ["Talent assessment", "Cost analysis", "Team structure", "Onboarding plan"]
  },
  seo: {
    id: "seo",
    title: "Free SEO Audit",
    framework: "SEO Checkmate™",
    duration: "30 minutes",
    description: "Comprehensive SEO analysis to improve your search rankings and organic traffic",
    idealFor: ["Content websites", "E-commerce", "Service businesses", "Local businesses"],
    outcomes: ["SEO audit", "Keyword opportunities", "Technical issues", "Content strategy"]
  },
  web: {
    id: "web",
    title: "Free Tech Consultation",
    framework: "LaunchPad™",
    duration: "45 minutes",
    description: "Technical consultation for web development, migrations, and digital infrastructure",
    idealFor: ["Startups", "Enterprises", "Digital products", "API integrations"],
    outcomes: ["Tech stack review", "Development roadmap", "Security audit", "Performance analysis"]
  }
}

// Common timezones
const timezones = [
  { value: "America/New_York", label: "Eastern Time (ET)" },
  { value: "America/Chicago", label: "Central Time (CT)" },
  { value: "America/Denver", label: "Mountain Time (MT)" },
  { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
  { value: "America/Anchorage", label: "Alaska Time (AKT)" },
  { value: "Pacific/Honolulu", label: "Hawaii Time (HT)" },
  { value: "Europe/London", label: "London (GMT/BST)" },
  { value: "Europe/Paris", label: "Central European (CET)" },
  { value: "Europe/Berlin", label: "Berlin (CET)" },
  { value: "Asia/Dubai", label: "Dubai (GST)" },
  { value: "Asia/Singapore", label: "Singapore (SGT)" },
  { value: "Asia/Tokyo", label: "Tokyo (JST)" },
  { value: "Asia/Shanghai", label: "China (CST)" },
  { value: "Asia/Kolkata", label: "India (IST)" },
  { value: "Australia/Sydney", label: "Sydney (AEST)" },
  { value: "Australia/Perth", label: "Perth (AWST)" },
  { value: "Pacific/Auckland", label: "New Zealand (NZST)" },
]

export default function BookConsultationPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params)
  const consultation = consultationTypes[type]
  
  const createConsultation = useMutation(api.consultations.createConsultation)
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: ""
  })
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTimezone, setSelectedTimezone] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  // If consultation type doesn't exist, show error
  if (!consultation) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Consultation Not Found</h1>
          <p className="text-gray-400 mb-8">The consultation type you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/contact">
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Contact
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = "Full name is required"
    if (!formData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }
    if (!selectedDate) newErrors.date = "Preferred date is required"
    if (!selectedTime.trim()) newErrors.time = "Preferred time is required"
    if (!selectedTimezone) newErrors.timezone = "Please select your timezone"
    if (!formData.message.trim()) newErrors.message = "Please tell us about your project/goals"
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      await createConsultation({
        consultationType: consultation.id,
        consultationTitle: consultation.title,
        framework: consultation.framework,
        duration: consultation.duration,
        name: formData.name,
        email: formData.email,
        company: formData.company || undefined,
        phone: formData.phone || undefined,
        preferredDate: selectedDate,
        preferredTime: selectedTime,
        timezone: selectedTimezone,
        message: formData.message,
      })
      
      setShowSuccess(true)
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: ""
      })
      setSelectedTime("")
      setSelectedDate("")
      setSelectedTimezone("")
      
    } catch (error) {
      console.error("Error submitting consultation:", error)
      setErrors({ submit: "Failed to submit. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <Header />
      
      {/* Success Dialog */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowSuccess(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gradient-to-br from-slate-800 to-slate-900 border border-white/10 rounded-3xl p-8 max-w-md w-full text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-6">
                <PartyPopper className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Consultation Booked!
              </h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Thank you for booking a <span className="text-indigo-400 font-medium">{consultation.title}</span>. 
                We&apos;ll review your request and reply to <span className="text-indigo-400 font-medium">your email</span> within 24 hours to confirm your consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => setShowSuccess(false)}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                >
                  Book Another
                </Button>
                <Link href="/contact" className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10"
                  >
                    Back to Contact
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link 
            href="/contact"
            className="inline-flex items-center text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Consultations
          </Link>
          
          <motion.div 
            className="max-w-4xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm px-4 py-1.5">
                {consultation.framework}
              </Badge>
              <span className="flex items-center text-indigo-400 text-sm font-medium">
                <Clock className="w-4 h-4 mr-1.5" />
                {consultation.duration}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              {consultation.title}
            </h1>
            <p className="text-lg text-gray-300 mb-6 leading-relaxed max-w-2xl">
              {consultation.description}
            </p>
            
            {/* What you'll get */}
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
                <h3 className="font-semibold text-white mb-3">Ideal For</h3>
                <div className="flex flex-wrap gap-2">
                  {consultation.idealFor.map((item, index) => (
                    <Badge key={index} variant="outline" className="border-indigo-500/30 text-indigo-300 text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="bg-slate-800/50 border border-white/10 rounded-xl p-4">
                <h3 className="font-semibold text-white mb-3">You&apos;ll Get</h3>
                <ul className="space-y-1.5">
                  {consultation.outcomes.map((outcome, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Email Notice */}
            <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4 mb-8 flex items-start gap-3">
              <Mail className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-indigo-200 font-medium">We&apos;ll reply to your email</p>
                <p className="text-sm text-gray-400">
                  After submitting this form, our team will review your request and send a confirmation 
                  to the email address you provide below within 24 hours.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10">
              <h2 className="text-2xl font-bold text-white mb-6">Complete Your Booking</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label htmlFor="name" className="text-white pb-2">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Michael Smith"
                      className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${errors.name ? 'border-red-500' : ''}`}
                    />
                    {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-white pb-2">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="michael@company.com"
                      className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${errors.email ? 'border-red-500' : ''}`}
                    />
                    {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Company & Phone */}
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label htmlFor="company" className="text-white pb-2">Company Name</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Acme Corporation"
                      className="bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-white pb-2">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 123-4567"
                      className="bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label htmlFor="date" className="text-white flex items-center gap-2 pb-2">
                      <Calendar className="w-4 h-4 text-indigo-400" />
                      Preferred Date *
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => {
                        setSelectedDate(e.target.value)
                        if (errors.date) setErrors(prev => ({ ...prev, date: "" }))
                      }}
                      min={new Date().toISOString().split('T')[0]}
                      className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${errors.date ? 'border-red-500' : ''}`}
                    />
                    {errors.date && <p className="text-red-400 text-sm mt-1">{errors.date}</p>}
                  </div>
                  <div>
                    <Label htmlFor="time" className="text-white flex items-center gap-2 pb-2">
                      <Clock className="w-4 h-4 text-indigo-400" />
                      Preferred Time *
                    </Label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={selectedTime}
                      onChange={(e) => {
                        setSelectedTime(e.target.value)
                        if (errors.time) setErrors(prev => ({ ...prev, time: "" }))
                      }}
                      className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${errors.time ? 'border-red-500' : ''}`}
                    />
                    {errors.time && <p className="text-red-400 text-sm mt-1">{errors.time}</p>}
                  </div>
                </div>

                {/* Timezone */}
                <div>
                  <Label htmlFor="timezone" className="text-white flex items-center gap-2 pb-2">
                    <Globe className="w-4 h-4 text-indigo-400" />
                    Your Timezone *
                  </Label>
                  <select
                    id="timezone"
                    name="timezone"
                    value={selectedTimezone}
                    onChange={(e) => {
                      setSelectedTimezone(e.target.value)
                      if (errors.timezone) setErrors(prev => ({ ...prev, timezone: "" }))
                    }}
                    className={`w-full p-3 bg-slate-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white ${errors.timezone ? 'border-red-500' : ''}`}
                  >
                    <option value="" className="bg-slate-800">Select your timezone</option>
                    {timezones.map((tz) => (
                      <option key={tz.value} value={tz.value} className="bg-slate-800">
                        {tz.label}
                      </option>
                    ))}
                  </select>
                  {errors.timezone && <p className="text-red-400 text-sm mt-1">{errors.timezone}</p>}
                </div>

                {/* Message */}
                <div>
                  <Label htmlFor="message" className="text-white pb-2">
                    Tell us about your project/goals *
                  </Label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    className={`w-full p-4 bg-slate-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-gray-400 ${errors.message ? 'border-red-500' : ''}`}
                    placeholder="Please describe your current challenges, goals, and what you hope to achieve from this consultation..."
                  />
                  {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
                </div>

                {errors.submit && (
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                    <p className="text-red-400 text-sm">{errors.submit}</p>
                  </div>
                )}

                <Button 
                  type="submit" 
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 border-0 font-semibold shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      Book My {consultation.title}
                      <CheckCircle className="ml-2 w-4 h-4" />
                    </>
                  )}
                </Button>

                <p className="text-center text-sm text-gray-400">
                  By submitting, you agree to our terms and privacy policy. 
                  We&apos;ll never share your information with third parties.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
