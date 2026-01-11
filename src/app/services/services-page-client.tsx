'use client'

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import type { ServiceDataBase } from "@/lib/services-data"

interface ServicesPageClientProps {
  services: ServiceDataBase[]
  processSteps: {
    step: string
    title: string
    description: string
  }[]
}

export function ServicesPageClient({ services, processSteps }: ServicesPageClientProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full filter blur-3xl"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Our Services
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Transform Your Business with
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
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
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
              <AnimatedCounter end={147} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Businesses Transformed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
              <AnimatedCounter end={220} prefix="$" suffix="M+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Ad Spend Managed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
              <AnimatedCounter end={3201} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Employees Deployed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
              <AnimatedCounter end={19} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Countries Served</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Sections */}
      {services.map((service, index) => (
        <section key={index} className={`py-16 sm:py-20 lg:py-24 ${index % 2 === 0 ? 'bg-slate-900' : 'bg-slate-900/95'} relative overflow-hidden`}>
          {/* Background decoration */}
          <div className="absolute inset-0">
            <div className={`absolute ${index % 2 === 0 ? 'top-1/4 right-1/4' : 'bottom-1/4 left-1/4'} w-96 h-96 ${service.gradient.replace('from-', '').replace(' to-', '').split(' ')[0]}/5 rounded-full filter blur-3xl`}></div>
          </div>
          
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Content */}
              <div className={`${index % 2 === 0 ? 'lg:pr-8' : 'lg:pl-8'}`}>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                    <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
                    {service.framework}
                  </div>
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-12 h-12 sm:hidden bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}>
                      {service.icon}
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                      {service.title}
                    </h2>
                  </div>
                  <div className={`inline-block px-6 py-3 bg-gradient-to-r ${service.gradient}/20 rounded-xl text-lg font-bold text-white mb-6`}>
                    {service.stats}
                  </div>
                  <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Features */}
                  <div className="mb-8">
                    <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.slice(0, 5).map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center">
                          <div className={`w-2 h-2 bg-gradient-to-r ${service.gradient} rounded-full mr-3`}></div>
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Link href={`/services/${service.slug}`}>
                    <Button
                      className={`relative bg-gradient-to-r ${service.gradient} hover:shadow-lg hover:shadow-white/20 text-white px-8 py-4 text-base font-semibold rounded-sm transition-all duration-300 group hover:scale-105 active:scale-95`}
                    >
                      <span className="flex items-center">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm"></div>
                    </Button>
                  </Link>
                </motion.div>
              </div>
              
              {/* Visual */}
              <div className={`${index % 2 === 0 ? 'lg:pl-8' : 'lg:pr-8'}`}>
                <motion.div
                  className="relative"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className={`relative bg-gradient-to-br ${service.gradient} p-[3px] rounded-3xl`}>
                    <div className="bg-slate-900 rounded-3xl p-8 sm:p-12">
                      <div className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br ${service.gradient} rounded-3xl flex items-center justify-center text-5xl sm:text-6xl shadow-2xl mb-6 hidden sm:flex`}>
                        {service.icon}
                      </div>
                      <div className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white mb-2">{service.stats}</div>
                        <div className="text-gray-400">Proven Results</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Process Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-b from-slate-900 via-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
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
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg">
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
    </>
  )
}
