'use client'

import { motion } from "framer-motion"
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"


const services = [
  {
    title: "Digital Marketing",
    framework: "GrowthEngine™",
    description: "$220M+ ad spend managed with 4.7x average ROAS. Multi-platform campaigns across Google, Meta, TikTok with proven conversion funnels.",
    icon: "📈",
    gradient: "from-purple-500 to-pink-500",
    shadowColor: "rgba(168, 85, 247, 0.5)",
    href: "/services/marketing",
    stats: "4.7x ROAS"
  },
  {
    title: "Global Staffing",
    framework: "TeamBolt™",
    description: "3,201 employees deployed with 98% satisfaction rate. Professional staffing solutions with 70-85% cost savings vs US rates.",
    icon: "🌍",
    gradient: "from-cyan-500 to-blue-500",
    shadowColor: "rgba(6, 182, 212, 0.5)",
    href: "/services/staffing",
    stats: "98% Satisfaction"
  },
  {
    title: "Software Development",
    framework: "BuildForge™",
    description: "1,500+ applications built by 25+ expert developers. Web, mobile, and cross-platform solutions with ongoing support.",
    icon: "💻",
    gradient: "from-green-500 to-emerald-500",
    shadowColor: "rgba(34, 197, 94, 0.5)",
    href: "/services/software-development",
    stats: "1,500+ Apps Built"
  },
  {
    title: "SEO Services",
    framework: "SEO Checkmate™",
    description: "732 websites optimized with 300+ Page #1 rankings. Comprehensive on-page, technical, and off-page SEO strategies.",
    icon: "🔍",
    gradient: "from-orange-500 to-red-500",
    shadowColor: "rgba(249, 115, 22, 0.5)",
    href: "/services/seo",
    stats: "300+ #1 Rankings"
  },
  {
    title: "Business Transformation",
    framework: "OPS Architect™",
    description: "147+ businesses transformed with 1,000+ hours saved monthly. Process automation, SAP integration, and workflow optimization.",
    icon: "⚡",
    gradient: "from-indigo-500 to-purple-500",
    shadowColor: "rgba(99, 102, 241, 0.5)",
    href: "/services/transformation",
    stats: "147+ Transformed"
  },
  {
    title: "E-commerce Solutions",
    framework: "EcomAscend™",
    description: "120 e-commerce brands scaled. From $4,500 to $180,000 in 5 months. Shopify, Amazon, ads management, and CRO.",
    icon: "🚀",
    gradient: "from-emerald-500 to-pink-500",
    shadowColor: "rgba(236, 72, 153, 0.5)",
    href: "/services/ecommerce",
    stats: "$4.5K→$180K"
  }
]

export function ServiceCards() {
  return (
    <section className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
            Our Expertise
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Our <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Proprietary Frameworks</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Proven systems that deliver measurable results across 19+ countries. Transform your business with our specialized expertise.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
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
                   <div className={`bg-slate-900 rounded-2xl p-4 sm:p-6 h-full backdrop-blur-sm relative z-10 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-white/30 group flex flex-col`}
                      style={{
                        '--button-glow': `0 10px 15px -3px ${service.shadowColor}, 0 4px 6px -2px ${service.shadowColor}`
                      } as React.CSSProperties}
                   >
                    <CardHeader className="text-center pb-2 sm:pb-4 flex-shrink-0">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-4 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-lg transition-all duration-500 group-hover:scale-110`}>
                        {service.icon}
                      </div>
                      <CardTitle className="text-white text-lg sm:text-xl font-bold mb-1 sm:mb-2">{service.title}</CardTitle>
                      <div className={`inline-block px-2 py-1 sm:px-3 sm:py-1 bg-gradient-to-r ${service.gradient} rounded-full text-xs font-bold text-white mb-2 sm:mb-4`}>
                        {service.framework}
                      </div>
                    </CardHeader>
                    <CardContent className="text-center flex-grow flex flex-col">
                      <div className={`inline-block px-3 py-1 sm:px-4 sm:py-2 bg-gradient-to-r ${service.gradient}/20 rounded-lg text-xs sm:text-sm font-bold text-white mb-2 sm:mb-4`}>
                        {service.stats}
                      </div>
                      <CardDescription className="text-gray-300 mb-3 sm:mb-6 leading-relaxed text-sm sm:text-base flex-grow">
                        {service.description}
                      </CardDescription>
                       <Link href={service.href} className="mt-auto">
                          <motion.div
                            className={`relative p-[2px] rounded-xl`}
                          >
                            <Button
                              variant="outline"
                              className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-4 py-1.5 sm:px-6 sm:py-2 rounded-xl transition-all duration-500 w-full bg-transparent hover:border-transparent relative z-10 group-hover:shadow-[var(--button-glow)] text-sm sm:text-base"
                            >
                              Learn More
                            </Button>
                          </motion.div>
                       </Link>
                    </CardContent>
                  </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}