"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Target, TrendingUp, CheckCircle, Mail, Phone, MessageSquare, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BookingWidget } from "@/components/booking-widget"
import Link from "next/link"

export default function ContactPage() {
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

      {/* Consultation Types */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-900/95">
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

      {/* Booking Widget */}
      <BookingWidget />

      {/* Alternative Contact Methods */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-900/95">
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
      <section className="py-12 sm:py-16 lg:py-24">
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
