'use client'

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, TrendingUp, Users, Globe, Search, ShoppingCart, Code, Zap } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const services = [
  {
    title: "Digital Marketing",
    framework: "GrowthEngine™",
    description: "$220M+ ad spend managed with 4.7x average ROAS. Multi-platform campaigns across Google, Meta, TikTok with proven conversion funnels.",
    icon: "📈",
    gradient: "from-purple-500 to-pink-500",
    shadowColor: "rgba(168, 85, 247, 0.5)",
    href: "/services/marketing",
    stats: "4.7x ROAS",
    features: ["Multi-Platform Campaigns", "Conversion Optimization", "Advanced Analytics", "A/B Testing", "Retargeting Strategies"],
    iconComponent: TrendingUp
  },
  {
    title: "Global Staffing",
    framework: "TeamBolt™",
    description: "3,201 employees deployed with 98% satisfaction rate. Professional staffing solutions with 70-85% cost savings vs US rates.",
    icon: "🌍",
    gradient: "from-cyan-500 to-blue-500",
    shadowColor: "rgba(6, 182, 212, 0.5)",
    href: "/services/staffing",
    stats: "98% Satisfaction",
    features: ["Remote Teams", "24/7 Support", "Cost Optimization", "Talent Matching", "Performance Management"],
    iconComponent: Users
  },
  {
    title: "Web Development",
    framework: "LaunchPad™",
    description: "1,431 websites built by 20+ expert developers. Custom solutions, hosting, maintenance, and seamless platform migrations.",
    icon: "💻",
    gradient: "from-green-500 to-emerald-500",
    shadowColor: "rgba(34, 197, 94, 0.5)",
    href: "/services/web-development",
    stats: "1,431 Sites Built",
    features: ["Custom Development", "E-commerce Solutions", "API Integration", "Performance Optimization", "Security Audits"],
    iconComponent: Code
  },
  {
    title: "SEO Services",
    framework: "SEO Checkmate™",
    description: "732 websites optimized with 300+ Page #1 rankings. Comprehensive on-page, technical, and off-page SEO strategies.",
    icon: "🔍",
    gradient: "from-orange-500 to-red-500",
    shadowColor: "rgba(249, 115, 22, 0.5)",
    href: "/services/seo",
    stats: "300+ #1 Rankings",
    features: ["Technical SEO", "Content Strategy", "Link Building", "Local SEO", "Analytics & Reporting"],
    iconComponent: Search
  },
  {
    title: "Business Transformation",
    framework: "OPS Architect™",
    description: "147+ businesses transformed with 1,000+ hours saved monthly. Process automation, SAP integration, and workflow optimization.",
    icon: "⚡",
    gradient: "from-indigo-500 to-purple-500",
    shadowColor: "rgba(99, 102, 241, 0.5)",
    href: "/services/transformation",
    stats: "147+ Transformed",
    features: ["Process Automation", "Workflow Design", "System Integration", "Change Management", "Performance Metrics"],
    iconComponent: Zap
  },
  {
    title: "E-commerce Solutions",
    framework: "EcomAscend™",
    description: "120 e-commerce brands scaled. From $4,500 to $180,000 in 5 months. Shopify, Amazon, ads management, and CRO.",
    icon: "🚀",
    gradient: "from-emerald-500 to-pink-500",
    shadowColor: "rgba(236, 72, 153, 0.5)",
    href: "/services/ecommerce",
    stats: "$4.5K→$180K",
    features: ["Platform Setup", "Product Optimization", "Conversion Rate Optimization", "Inventory Management", "Multi-Channel Selling"],
    iconComponent: ShoppingCart
  }
]

const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description: "We analyze your current operations, identify bottlenecks, and map out opportunities for growth and optimization."
  },
  {
    step: "02", 
    title: "Strategy Development",
    description: "Our experts create a customized roadmap using our proprietary frameworks tailored to your specific business needs."
  },
  {
    step: "03",
    title: "Implementation & Launch",
    description: "We execute the strategy with our skilled teams, ensuring seamless integration and minimal disruption to your operations."
  },
  {
    step: "04",
    title: "Optimization & Scale",
    description: "Continuous monitoring, data-driven adjustments, and scaling strategies to maximize your ROI and long-term success."
  }
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900">
      <Header />
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
              Our Services
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Transform Your Business with
              <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Proprietary Frameworks
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Proven systems that deliver measurable results across 19+ countries. From digital marketing to global staffing, 
              our specialized expertise transforms businesses worldwide.
            </p>
          </motion.div>

          {/* Stats Overview */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 xl:gap-8 mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">147+</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Businesses Transformed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">$220M+</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Ad Spend Managed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">3,201</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Employees Deployed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">19+</div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Countries Served</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <motion.div 
                  className={`relative bg-gradient-to-br ${service.gradient} p-[2px] rounded-2xl h-full group cursor-pointer overflow-hidden`}
                  whileHover={{ 
                    boxShadow: `0 -0px 420px -10px ${service.shadowColor}, 0 -0px 50px -5px ${service.shadowColor}`
                  }}
                  transition={{ 
                    boxShadow: { duration: 0.2, ease: "easeInOut" }
                  }}
                >
                  <div className={`bg-slate-900 rounded-2xl p-6 h-full backdrop-blur-sm relative z-10 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-white/30`}>
                    <CardHeader className="text-center pb-4">
                      <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-3xl shadow-lg transition-all duration-500 group-hover:scale-110`}>
                        {service.icon}
                      </div>
                      <CardTitle className="text-white text-xl font-bold mb-2">{service.title}</CardTitle>
                      <div className={`inline-block px-3 py-1 bg-gradient-to-r ${service.gradient} rounded-full text-xs font-bold text-white mb-4`}>
                        {service.framework}
                      </div>
                      <div className={`inline-block px-4 py-2 bg-gradient-to-r ${service.gradient}/20 rounded-lg text-sm font-bold text-white mb-4`}>
                        {service.stats}
                      </div>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="text-gray-300 mb-6 leading-relaxed">
                        {service.description}
                      </CardDescription>
                      
                      {/* Features List */}
                      <div className="mb-6">
                        <div className="flex flex-wrap gap-1 justify-center">
                          {service.features.slice(0, 3).map((feature, featureIndex) => (
                            <Badge key={featureIndex} variant="outline" className="text-xs border-white/20 text-white/80">
                              {feature}
                            </Badge>
                          ))}
                          {service.features.length > 3 && (
                            <Badge variant="outline" className="text-xs border-white/20 text-white/60">
                              +{service.features.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <Link href={service.href}>
                        <Button
                          variant="outline"
                          className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-6 py-2 rounded-xl transition-all duration-500 w-full bg-transparent hover:border-transparent group-hover:shadow-lg"
                        >
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </CardContent>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              How We Transform Your Business
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              A systematic approach to business transformation using our proven frameworks and methodologies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
                className="text-center"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-purple-500 to-cyan-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Ready to Transform Your Business?
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed">
              Join 147+ businesses that have already transformed their operations with our expert solutions and proprietary frameworks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
              <Link href="/contact">
                <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] sm:min-w-[180px]">
                  Start Your Project
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-xl transition-all duration-300 bg-transparent min-w-[160px] sm:min-w-[180px]">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}