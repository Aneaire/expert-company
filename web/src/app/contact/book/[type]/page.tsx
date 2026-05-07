"use client"

import { useState, use } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, CheckCircle, ArrowLeft, Mail, Loader2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"


const consultationTypes: Record<string, {
  id: string
  title: string
  framework: string
  duration: string
  description: string
  idealFor: string[]
  outcomes: string[]
  calUrl: string
}> = {
  "business-transformation": {
    id: "business-transformation",
    title: "Business Transformation Strategy Call",
    framework: "OPS Architect™",
    duration: "60 minutes",
    description: "Ready to transform how your business operates? We'll identify where AI, automation, and smarter systems can eliminate bottlenecks, reduce costs, and unlock growth",
    idealFor: ["Traditional businesses", "SMEs scaling up", "Operations-heavy companies", "Businesses facing inefficiencies"],
    outcomes: ["Transformation roadmap", "Process audit", "Cost reduction plan", "Implementation timeline"],
    calUrl: "https://cal.com/aneaire-dl8uys/business-transformation-strategy-call"
  },
  transformation: {
    id: "transformation",
    title: "AI Automation Strategy Call",
    framework: "OPS Architect™",
    duration: "60 minutes",
    description: "For businesses ready to deploy AI agents, LLM workflows, and intelligent automation to eliminate manual work and scale faster",
    idealFor: ["Operations-heavy businesses", "E-commerce & logistics", "Professional services", "Any team doing repetitive work"],
    outcomes: ["AI opportunity audit", "Automation roadmap", "ROI projection", "Recommended AI stack"],
    calUrl: "https://cal.com/aneaire-dl8uys/ai-automation-strategy"
  },
  marketing: {
    id: "marketing",
    title: "Digital Marketing Strategy",
    framework: "GrowthEngine™",
    duration: "60 minutes",
    description: "Comprehensive marketing strategy session for scaling your customer acquisition",
    idealFor: ["E-commerce", "SaaS", "Service businesses", "Startups"],
    outcomes: ["Growth strategy", "Channel recommendations", "Budget planning", "Competitive analysis"],
    calUrl: "https://cal.com/aneaire-dl8uys/digital-marketing-strategy"
  },
  staffing: {
    id: "staffing",
    title: "Talent Discovery Call",
    framework: "TeamBolt™",
    duration: "60 minutes",
    description: "Find the perfect remote talent solution for your growing business needs",
    idealFor: ["Agencies", "Tech companies", "Growing businesses", "Startups"],
    outcomes: ["Talent assessment", "Cost analysis", "Team structure", "Onboarding plan"],
    calUrl: "https://cal.com/aneaire-dl8uys/talent-discovery-call"
  },
  web: {
    id: "web",
    title: "Free Tech Consultation",
    framework: "BuildForge™",
    duration: "60 minutes",
    description: "Technical consultation for web development, migrations, and digital infrastructure",
    idealFor: ["Startups", "Enterprises", "Digital products", "API integrations"],
    outcomes: ["Tech stack review", "Development roadmap", "Security audit", "Performance analysis"],
    calUrl: "https://cal.com/aneaire-dl8uys/free-tech-consultation"
  }
}

export default function BookConsultationPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params)
  const [activeTab, setActiveTab] = useState<'meeting' | 'email'>('meeting')
  const consultation = consultationTypes[type]

  const [emailFormData, setEmailFormData] = useState({ name: "", email: "", message: "" })
  const [isEmailSending, setIsEmailSending] = useState(false)
  const [emailSuccess, setEmailSuccess] = useState(false)
  const [emailErrors, setEmailErrors] = useState<Record<string, string>>({})

  if (!consultation) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <h1 className="font-display text-3xl font-bold text-foreground mb-4">Consultation Not Found</h1>
          <p className="text-muted-foreground mb-8">The consultation type you're looking for doesn't exist.</p>
          <Link href="/contact">
            <button className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)]">
              <ArrowLeft className="w-4 h-4" />
              Back to Contact
            </button>
          </Link>
        </div>
        <Footer />
      </div>
    )
  }

  const handleEmailInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setEmailFormData(prev => ({ ...prev, [name]: value }))
    if (emailErrors[name]) setEmailErrors(prev => ({ ...prev, [name]: "" }))
  }

  const validateEmailForm = () => {
    const newErrors: Record<string, string> = {}
    if (!emailFormData.name.trim()) newErrors.name = "Full name is required"
    if (!emailFormData.email.trim()) newErrors.email = "Email is required"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailFormData.email)) newErrors.email = "Please enter a valid email address"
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
        body: JSON.stringify({ ...emailFormData, consultationType: consultation.title }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || 'Failed to send email')
      setEmailSuccess(true)
      setEmailFormData({ name: "", email: "", message: "" })
    } catch (error) {
      setEmailErrors({ submit: error instanceof Error ? error.message : "Failed to send email. Please try again." })
    } finally {
      setIsEmailSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] mb-8 min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Consultations
          </Link>

          <motion.div
            className="max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-xs font-semibold text-brand uppercase tracking-widest">{consultation.framework}</span>
              <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                {consultation.duration}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              {consultation.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              {consultation.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-px bg-border">
              <div className="bg-surface p-6">
                <h3 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-4">Ideal For</h3>
                <div className="flex flex-wrap gap-2">
                  {consultation.idealFor.map((item) => (
                    <span key={item} className="text-xs border border-border text-muted-foreground px-3 py-1">{item}</span>
                  ))}
                </div>
              </div>
              <div className="bg-surface p-6">
                <h3 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-4">You'll Get</h3>
                <ul className="space-y-2">
                  {consultation.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0"></span>
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact tabs */}
      <section className="py-16 sm:py-20 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">How to Connect</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground leading-tight">
              Choose your preferred contact method
            </h2>
          </div>

          <div className="flex gap-0 mb-8 border border-border w-fit">
            <button
              onClick={() => setActiveTab('meeting')}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-colors duration-[var(--duration-fast)] min-h-[44px] ${
                activeTab === 'meeting' ? 'bg-brand text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              <Calendar className="w-4 h-4" />
              Book a Meeting
            </button>
            <button
              onClick={() => setActiveTab('email')}
              className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-colors duration-[var(--duration-fast)] min-h-[44px] border-l border-border ${
                activeTab === 'email' ? 'bg-brand text-primary-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
              }`}
            >
              <Mail className="w-4 h-4" />
              Email Us
            </button>
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
            className="max-w-6xl"
          >
            {activeTab === 'meeting' ? (
              <div className="border border-border bg-background">
                <div className="w-full overflow-hidden">
                  <iframe
                    src={`${consultation.calUrl}?embed=true&theme=dark`}
                    width="100%"
                    height="700"
                    frameBorder="0"
                    style={{ border: 0, display: 'block' }}
                    title={`Book ${consultation.title}`}
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground py-6 border-t border-border">
                  Or{' '}
                  <a href={`mailto:support@expertsolutionoutsourcingbpo.com?subject=${encodeURIComponent(consultation.title)}`} className="text-brand hover:text-brand-hover underline">
                    email us
                  </a>{' '}
                  directly for urgent inquiries.
                </p>
              </div>
            ) : (
              <div className="border border-border bg-background p-6 sm:p-8 lg:p-10">
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Send us a message</h3>
                  <p className="text-muted-foreground mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

                  {emailSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="border border-border p-8 text-center"
                    >
                      <CheckCircle className="w-12 h-12 text-brand mx-auto mb-4" />
                      <h4 className="font-display text-xl font-bold text-foreground mb-2">Message Sent!</h4>
                      <p className="text-muted-foreground mb-6">Thank you for reaching out. We'll respond within 24 hours.</p>
                      <button
                        onClick={() => setEmailSuccess(false)}
                        className="bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleEmailSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="emailName" className="text-foreground text-sm font-medium mb-2 block">Full Name *</Label>
                        <Input
                          id="emailName"
                          name="name"
                          value={emailFormData.name}
                          onChange={handleEmailInputChange}
                          placeholder="Michael Smith"
                          className={`bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand ${emailErrors.name ? 'border-brand' : ''}`}
                        />
                        {emailErrors.name && <p className="text-brand text-xs mt-1">{emailErrors.name}</p>}
                      </div>
                      <div>
                        <Label htmlFor="emailEmail" className="text-foreground text-sm font-medium mb-2 block">Email Address *</Label>
                        <Input
                          id="emailEmail"
                          name="email"
                          type="email"
                          value={emailFormData.email}
                          onChange={handleEmailInputChange}
                          placeholder="michael@company.com"
                          className={`bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand ${emailErrors.email ? 'border-brand' : ''}`}
                        />
                        {emailErrors.email && <p className="text-brand text-xs mt-1">{emailErrors.email}</p>}
                      </div>
                      <div>
                        <Label htmlFor="emailMessage" className="text-foreground text-sm font-medium mb-2 block">Message *</Label>
                        <textarea
                          id="emailMessage"
                          name="message"
                          rows={6}
                          value={emailFormData.message}
                          onChange={handleEmailInputChange}
                          className={`w-full p-3 bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand ${emailErrors.message ? 'border-brand' : ''}`}
                          placeholder="Tell us about your project or inquiry..."
                        />
                        {emailErrors.message && <p className="text-brand text-xs mt-1">{emailErrors.message}</p>}
                      </div>
                      {emailErrors.submit && (
                        <div className="border border-brand/30 bg-brand/5 p-3">
                          <p className="text-brand text-sm">{emailErrors.submit}</p>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={isEmailSending}
                        className="w-full bg-brand hover:bg-brand-hover disabled:opacity-50 text-primary-foreground py-3 font-semibold transition-colors duration-[var(--duration-fast)]"
                      >
                        {isEmailSending ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Sending...
                          </span>
                        ) : 'Send Message'}
                      </button>
                    </form>
                  )}

                  <p className="mt-4 text-muted-foreground text-sm">
                    Or email us directly:{' '}
                    <a href={`mailto:support@expertsolutionoutsourcingbpo.com?subject=${encodeURIComponent(consultation.title)}`} className="text-brand hover:text-brand-hover underline">
                      support@expertsolutionoutsourcingbpo.com
                    </a>
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
