"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Target, TrendingUp, CheckCircle, Mail, Phone, MessageSquare, ArrowRight, Loader2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingWidget } from "@/components/booking-widget"
import Link from "next/link"

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<'meeting' | 'email'>('meeting')

  // Email form state
  const [emailFormData, setEmailFormData] = useState({
    name: "",
    email: "",
    message: ""
  })
  const [isEmailSending, setIsEmailSending] = useState(false)
  const [emailSuccess, setEmailSuccess] = useState(false)
  const [emailErrors, setEmailErrors] = useState<Record<string, string>>({})

  // Email form handlers
  const handleEmailInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setEmailFormData(prev => ({ ...prev, [name]: value }))
    if (emailErrors[name]) {
      setEmailErrors(prev => ({ ...prev, [name]: "" }))
    }
  }

  const validateEmailForm = () => {
    const newErrors: Record<string, string> = {}

    if (!emailFormData.name.trim()) newErrors.name = "Full name is required"
    if (!emailFormData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailFormData.email)) {
      newErrors.email = "Please enter a valid email address"
    }
    if (!emailFormData.message.trim()) newErrors.message = "Message is required"

    setEmailErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmailForm()) return

    setIsEmailSending(true)
    setEmailErrors({})

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: emailFormData.name,
          email: emailFormData.email,
          message: emailFormData.message,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send email')
      }

      setEmailSuccess(true)
      setEmailFormData({ name: "", email: "", message: "" })
    } catch (error) {
      console.error("Error sending email:", error)
      setEmailErrors({
        submit: error instanceof Error ? error.message : "Failed to send email. Please try again."
      })
    } finally {
      setIsEmailSending(false)
    }
  }
  const consultationTypes = [
    {
      id: "transformation",
      title: "Business Transformation Call",
      framework: "OPS Architect™",
      duration: "45 minutes",
      description: "Perfect for businesses looking to streamline operations and automate processes",
      idealFor: ["Manufacturing", "Logistics", "Operations", "Process-heavy businesses"],
      outcomes: ["Process mapping", "Automation roadmap", "ROI analysis", "Implementation timeline"]
    },
    {
      id: "marketing",
      title: "Digital Marketing Strategy",
      framework: "GrowthEngine™",
      duration: "60 minutes",
      description: "Comprehensive marketing strategy session for scaling your customer acquisition",
      idealFor: ["E-commerce", "SaaS", "Service businesses", "Startups"],
      outcomes: ["Growth strategy", "Channel recommendations", "Budget planning", "Competitive analysis"]
    },
    {
      id: "ecommerce",
      title: "E-commerce Strategy Call",
      framework: "EcomAscend™",
      duration: "45 minutes",
      description: "Specialized consultation for online stores looking to increase revenue and conversion",
      idealFor: ["Shopify stores", "Amazon sellers", "Multi-channel retailers"],
      outcomes: ["Revenue optimization", "Conversion audit", "Platform strategy", "Marketing funnel"]
    },
    {
      id: "staffing",
      title: "Talent Discovery Call",
      framework: "TeamBolt™",
      duration: "30 minutes",
      description: "Find the perfect remote talent solution for your growing business needs",
      idealFor: ["Agencies", "Tech companies", "Growing businesses", "Startups"],
      outcomes: ["Talent assessment", "Cost analysis", "Team structure", "Onboarding plan"]
    },
    {
      id: "seo",
      title: "Free SEO Audit",
      framework: "SEO Checkmate™",
      duration: "30 minutes",
      description: "Comprehensive SEO analysis to improve your search rankings and organic traffic",
      idealFor: ["Content websites", "E-commerce", "Service businesses", "Local businesses"],
      outcomes: ["SEO audit", "Keyword opportunities", "Technical issues", "Content strategy"]
    },
    {
      id: "web",
      title: "Free Tech Consultation",
      framework: "LaunchPad™",
      duration: "45 minutes",
      description: "Technical consultation for web development, migrations, and digital infrastructure",
      idealFor: ["Startups", "Enterprises", "Digital products", "API integrations"],
      outcomes: ["Tech stack review", "Development roadmap", "Security audit", "Performance analysis"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Free Consultation
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Schedule Your
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Strategy Session
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed max-w-3xl mx-auto">
              Book a personalized consultation with our experts and discover how our proprietary 
              frameworks can transform your business and drive measurable results.
            </p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <span className="text-sm sm:text-base text-gray-300">Free Strategy Session</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <span className="text-sm sm:text-base text-gray-300">No Obligation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <span className="text-sm sm:text-base text-gray-300">Immediate ROI Insights</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Contact Options Tabs */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              How to Connect
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Choose Your Preferred
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Contact Method
              </span>
            </h2>
          </motion.div>

          {/* Tabs */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex bg-slate-800/50 border border-white/10 rounded-xl p-1">
              <button
                onClick={() => setActiveTab('meeting')}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'meeting'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Calendar className="w-4 h-4 inline mr-2" />
                Book a Meeting
              </button>
              <button
                onClick={() => setActiveTab('email')}
                className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === 'email'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <Mail className="w-4 h-4 inline mr-2" />
                Email Us
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto"
          >
            {activeTab === 'meeting' ? (
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10">
                <BookingWidget noPaddingX />
                <p className="text-center text-sm text-gray-400 mt-6 pb-6">
                  Or <button onClick={() => setActiveTab('email')} className="text-indigo-400 hover:text-indigo-300">email us</button> directly for urgent inquiries.
                </p>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10 text-center">
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-3">Send us a Message</h3>
                <p className="text-gray-300 mb-6 text-sm sm:text-base">
                  Fill out the form below and we&apos;ll get back to you within 24 hours.
                </p>

                {emailSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-green-500/30 p-8 max-w-2xl mx-auto"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold text-white mb-2">Message Sent!</h4>
                    <p className="text-gray-300 mb-6">
                      Thank you for reaching out. We&apos;ll respond to your inquiry within 24 hours.
                    </p>
                    <Button
                      onClick={() => setEmailSuccess(false)}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleEmailSubmit} className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-xl border border-white/10 p-6 sm:p-8 text-left max-w-2xl mx-auto">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="contactName" className="text-white pb-2">Full Name *</Label>
                        <Input
                          id="contactName"
                          name="name"
                          value={emailFormData.name}
                          onChange={handleEmailInputChange}
                          placeholder="Michael Smith"
                          className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${
                            emailErrors.name ? 'border-red-500' : ''
                          }`}
                        />
                        {emailErrors.name && (
                          <p className="text-red-400 text-xs mt-1">{emailErrors.name}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="contactEmail" className="text-white pb-2">Email Address *</Label>
                        <Input
                          id="contactEmail"
                          name="email"
                          type="email"
                          value={emailFormData.email}
                          onChange={handleEmailInputChange}
                          placeholder="michael@company.com"
                          className={`bg-slate-800/50 border-white/10 text-white placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500 ${
                            emailErrors.email ? 'border-red-500' : ''
                          }`}
                        />
                        {emailErrors.email && (
                          <p className="text-red-400 text-xs mt-1">{emailErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <Label htmlFor="contactMessage" className="text-white pb-2">Message *</Label>
                        <textarea
                          id="contactMessage"
                          name="message"
                          rows={6}
                          value={emailFormData.message}
                          onChange={handleEmailInputChange}
                          className={`w-full p-4 bg-slate-800/50 border border-white/10 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-white placeholder-gray-400 ${
                            emailErrors.message ? 'border-red-500' : ''
                          }`}
                          placeholder="Tell us about your project or inquiry..."
                        />
                        {emailErrors.message && (
                          <p className="text-red-400 text-xs mt-1">{emailErrors.message}</p>
                        )}
                      </div>
                      {emailErrors.submit && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                          <p className="text-red-400 text-sm">{emailErrors.submit}</p>
                        </div>
                      )}
                      <Button
                        type="submit"
                        disabled={isEmailSending}
                        className="w-full text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 border-0 font-semibold"
                      >
                        {isEmailSending ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </span>
                        ) : (
                          'Send Message'
                        )}
                      </Button>
                    </div>
                  </form>
                )}

                <p className="mt-4 text-gray-400 text-sm">
                  Or email us directly: <a href="mailto:support@expertsolutionoutsourcingbpo.com" className="text-indigo-400 hover:text-indigo-300">support@expertsolutionoutsourcingbpo.com</a>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-8 sm:py-12 lg:py-16 bg-slate-900/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Consultation Types
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Choose Your
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Expert Consultation
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Select the consultation that best matches your business needs and goals
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {consultationTypes.map((consultation, index) => (
              <motion.div
                key={consultation.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-6 sm:p-8 h-full group">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                    <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs sm:text-sm px-3 py-1">
                      {consultation.framework}
                    </Badge>
                    <span className="text-xs sm:text-sm text-indigo-400 font-medium">{consultation.duration}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 transition-colors">
                    {consultation.title}
                  </h3>
                  <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">{consultation.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-white mb-3 text-sm sm:text-base">Ideal For:</h4>
                    <div className="flex flex-wrap gap-2">
                      {consultation.idealFor.map((item, itemIndex) => (
                        <Badge key={itemIndex} variant="outline" className="border-indigo-500/30 text-indigo-300 text-xs px-2 py-1">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-white mb-3 text-sm sm:text-base">You&apos;ll Get:</h4>
                    <ul className="space-y-2">
                      {consultation.outcomes.map((outcome, outcomeIndex) => (
                        <li key={outcomeIndex} className="flex items-center gap-2 text-xs sm:text-sm text-gray-300">
                          <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link href={`/contact/book/${consultation.id}`}>
                    <Button 
                      className="w-full text-sm sm:text-base text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 border-0 group-hover:scale-105 transition-transform"
                    >
                      Book This Consultation
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-8 sm:py-12 lg:py-16 bg-slate-900/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Contact Options
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Other Ways to
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Reach Us
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Prefer to connect directly? We&apos;re here to help 24/7
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Mail,
                title: "Email Us",
                description: "Get a response within 24 hours",
                contact: "support@expertsolutionoutsourcingbpo.com",
                href: "mailto:support@expertsolutionoutsourcingbpo.com",
                gradient: "from-indigo-600 to-purple-600"
              },
              {
                icon: Phone,
                title: "Call Us",
                description: "Mon-Fri, 9AM-6PM EST",
                contact: "+1 (555) 123-4567",
                href: "tel:+1234567890",
                gradient: "from-purple-600 to-pink-600"
              },
              {
                icon: MessageSquare,
                title: "Live Chat",
                description: "Instant support during business hours",
                contact: "Start Chat",
                href: "/chat",
                gradient: "from-pink-600 to-red-600"
              }
            ].map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-6 sm:p-8 lg:p-10 text-center h-full group">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br ${method.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <method.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-3">{method.title}</h3>
                  <p className="text-gray-300 mb-6 text-sm sm:text-base">{method.description}</p>
                  {method.href.startsWith('mailto:') || method.href.startsWith('tel:') ? (
                    <a
                      href={method.href}
                      className="text-indigo-400 hover:text-indigo-300 font-medium text-xs sm:text-xs md:text-sm transition-colors break-all leading-relaxed"
                    >
                      {method.contact}
                    </a>
                  ) : (
                    <Link
                      href={method.href}
                      className="inline-block"
                    >
                      <Button
                        variant="outline"
                        className="border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10 hover:text-indigo-200 text-sm sm:text-base"
                      >
                        {method.contact}
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12 sm:mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              What to
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Expect
              </span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Your consultation journey with our expert team
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {[
              {
                icon: Calendar,
                title: "1. Book Your Slot",
                description: "Choose your consultation type and preferred time",
                gradient: "from-indigo-600 to-purple-600"
              },
              {
                icon: Users,
                title: "2. Expert Consultation",
                description: "Meet with our specialists for personalized strategy",
                gradient: "from-purple-600 to-pink-600"
              },
              {
                icon: Target,
                title: "3. Action Plan",
                description: "Receive a detailed roadmap tailored to your goals",
                gradient: "from-pink-600 to-red-600"
              },
              {
                icon: TrendingUp,
                title: "4. Implementation",
                description: "Execute plan with our expert support",
                gradient: "from-red-600 to-orange-600"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-6 sm:p-8 text-center h-full">
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                    <step.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
