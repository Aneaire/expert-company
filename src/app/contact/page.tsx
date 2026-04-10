"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, Clock, Users, Target, TrendingUp, CheckCircle, Mail, Phone, MessageSquare, ArrowRight, Loader2 } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] } }
}

export default function ContactPage() {
  const [activeTab, setActiveTab] = useState<'meeting' | 'email'>('meeting')

  const [emailFormData, setEmailFormData] = useState({ name: "", email: "", message: "" })
  const [isEmailSending, setIsEmailSending] = useState(false)
  const [emailSuccess, setEmailSuccess] = useState(false)
  const [emailErrors, setEmailErrors] = useState<Record<string, string>>({})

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
        body: JSON.stringify(emailFormData),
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

  const consultationTypes = [
    {
      id: "business-transformation",
      title: "Business Transformation Strategy Call",
      framework: "OPS Architect™",
      duration: "60 minutes",
      description: "Ready to transform how your business operates? We'll identify where smarter systems can eliminate bottlenecks, reduce costs, and unlock growth",
      idealFor: ["Traditional businesses", "SMEs scaling up", "Operations-heavy companies", "Businesses facing inefficiencies"],
      outcomes: ["Transformation roadmap", "Process audit", "Cost reduction plan", "Implementation timeline"]
    },
    {
      id: "transformation",
      title: "AI Automation Strategy Call",
      framework: "OPS Architect™",
      duration: "60 minutes",
      description: "For businesses ready to deploy AI agents and intelligent automation to eliminate manual work",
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
      id: "staffing",
      title: "Talent Discovery Call",
      framework: "TeamBolt™",
      duration: "60 minutes",
      description: "Find the perfect remote talent solution for your growing business needs",
      idealFor: ["Agencies", "Tech companies", "Growing businesses", "Startups"],
      outcomes: ["Talent assessment", "Cost analysis", "Team structure", "Onboarding plan"]
    },
    {
      id: "web",
      title: "Free Tech Consultation",
      framework: "BuildForge™",
      duration: "60 minutes",
      description: "Technical consultation for web development, migrations, and digital infrastructure",
      idealFor: ["Startups", "Enterprises", "Digital products", "API integrations"],
      outcomes: ["Tech stack review", "Development roadmap", "Security audit", "Performance analysis"]
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Free Consultation</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Schedule your strategy session
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Book a personalized consultation with our experts and discover how our proprietary
              frameworks can transform your business and drive measurable results.
            </p>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
              {["Free Strategy Session", "No Obligation", "Immediate ROI Insights"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-brand flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact tabs */}
      <section className="py-16 sm:py-20 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">How to Connect</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Choose your preferred contact method
            </h2>
          </div>

          {/* Tab buttons */}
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
                    src="https://cal.com/aneaire-dl8uys?embed=true&theme=dark"
                    width="100%"
                    height="700"
                    frameBorder="0"
                    style={{ border: 0, display: 'block' }}
                    title="Book a Consultation"
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground py-6 border-t border-border">
                  Or{' '}
                  <button onClick={() => setActiveTab('email')} className="text-brand hover:text-brand-hover underline">
                    email us
                  </button>{' '}
                  directly for urgent inquiries.
                </p>
              </div>
            ) : (
              <div className="border border-border bg-background p-6 sm:p-8 lg:p-10">
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl font-bold text-foreground mb-2">Send us a message</h3>
                  <p className="text-muted-foreground mb-8">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>

                  {emailSuccess ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="border border-border p-8 text-center"
                    >
                      <CheckCircle className="w-12 h-12 text-brand mx-auto mb-4" />
                      <h4 className="font-display text-xl font-bold text-foreground mb-2">Message Sent!</h4>
                      <p className="text-muted-foreground mb-6">
                        Thank you for reaching out. We'll respond to your inquiry within 24 hours.
                      </p>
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
                        <Label htmlFor="contactName" className="text-foreground text-sm font-medium mb-2 block">Full Name *</Label>
                        <Input
                          id="contactName"
                          name="name"
                          value={emailFormData.name}
                          onChange={handleEmailInputChange}
                          placeholder="Michael Smith"
                          className={`bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand ${emailErrors.name ? 'border-brand' : ''}`}
                        />
                        {emailErrors.name && <p className="text-brand text-xs mt-1">{emailErrors.name}</p>}
                      </div>
                      <div>
                        <Label htmlFor="contactEmail" className="text-foreground text-sm font-medium mb-2 block">Email Address *</Label>
                        <Input
                          id="contactEmail"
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
                        <Label htmlFor="contactMessage" className="text-foreground text-sm font-medium mb-2 block">Message *</Label>
                        <textarea
                          id="contactMessage"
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
                    <a href="mailto:support@expertsolutionoutsourcingbpo.com" className="text-brand hover:text-brand-hover underline">
                      support@expertsolutionoutsourcingbpo.com
                    </a>
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20 sm:py-28 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Consultation Types</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              Choose your expert consultation
            </h2>
            <p className="text-muted-foreground text-lg">Select the consultation that best matches your business needs and goals</p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {consultationTypes.map((consultation, index) => (
              <motion.div
                key={consultation.id}
                className="bg-background p-8 lg:p-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-semibold text-brand uppercase tracking-widest">{consultation.framework}</span>
                  <span className="text-xs text-muted-foreground">{consultation.duration}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{consultation.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{consultation.description}</p>

                <div className="mb-4">
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">Ideal For</h4>
                  <div className="flex flex-wrap gap-2">
                    {consultation.idealFor.map((item) => (
                      <span key={item} className="text-xs border border-border text-muted-foreground px-3 py-1">{item}</span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-3">You'll Get</h4>
                  <ul className="space-y-2">
                    {consultation.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0"></span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link href={`/contact/book/${consultation.id}`}>
                  <button className="w-full bg-brand hover:bg-brand-hover text-primary-foreground py-3 font-semibold transition-colors duration-[var(--duration-fast)] flex items-center justify-center gap-2 min-h-[44px]">
                    Book This Consultation
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Alternative Contact */}
      <section className="py-20 sm:py-28 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Contact Options</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              Other ways to reach us
            </h2>
            <p className="text-muted-foreground text-lg">Prefer to connect directly? We're here to help 24/7</p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {[
              {
                Icon: Mail,
                title: "Email Us",
                description: "Get a response within 24 hours",
                contact: "support@expertsolutionoutsourcingbpo.com",
                href: "mailto:support@expertsolutionoutsourcingbpo.com",
              },
              {
                Icon: Phone,
                title: "Call Us",
                description: "Mon–Fri, 9AM–6PM EST",
                contact: "+1 (555) 123-4567",
                href: "tel:+15551234567",
              },
              {
                Icon: MessageSquare,
                title: "Live Chat",
                description: "Instant support during business hours",
                contact: "Start Chat",
                href: "/chat",
              }
            ].map(({ Icon, title, description, contact, href }, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <Icon className="w-6 h-6 text-brand mb-6" />
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm mb-6">{description}</p>
                {href.startsWith('mailto:') || href.startsWith('tel:') ? (
                  <a href={href} className="text-brand hover:text-brand-hover text-sm font-medium transition-colors duration-[var(--duration-fast)] break-all">
                    {contact}
                  </a>
                ) : (
                  <Link href={href} className="inline-flex items-center gap-2 text-brand hover:text-brand-hover text-sm font-semibold transition-colors duration-[var(--duration-fast)] min-h-[44px]">
                    {contact}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 sm:py-28 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Process</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              What to expect
            </h2>
            <p className="text-muted-foreground text-lg mt-4">Your consultation journey with our expert team</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { Icon: Calendar, step: "01", title: "Book Your Slot", description: "Choose your consultation type and preferred time" },
              { Icon: Users, step: "02", title: "Expert Consultation", description: "Meet with our specialists for personalized strategy" },
              { Icon: Target, step: "03", title: "Action Plan", description: "Receive a detailed roadmap tailored to your goals" },
              { Icon: TrendingUp, step: "04", title: "Implementation", description: "Execute plan with our expert support" },
            ].map(({ Icon, step, title, description }, index) => (
              <motion.div
                key={index}
                className="bg-surface p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="font-display text-4xl font-bold text-border mb-4">{step}</div>
                <Icon className="w-5 h-5 text-brand mb-4" />
                <h3 className="font-display text-lg font-bold text-foreground mb-2">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
