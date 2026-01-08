"use client"

import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Globe, Users, Target, Award, TrendingUp, Clock, MapPin, Mail, Phone, ArrowRight, CheckCircle, Zap } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCarousel } from "@/components/blog-carousel"
import { AnimatedCounter } from "@/components/animated-counter"

export default function AboutPage() {
  const milestones = [
    {
      year: "2015",
      title: "Foundation",
      description: "Expert Solution Outsourcing established with a vision to transform business operations globally",
      achievement: "First 10 clients onboarded"
    },
    {
      year: "2018",
      title: "Global Expansion",
      description: "Expanded operations to 5 countries and launched proprietary OPS Architect™ framework",
      achievement: "50+ businesses transformed"
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Launched EcomAscend™ and GrowthEngine™ frameworks during the digital boom",
      achievement: "100+ employees deployed globally"
    },
    {
      year: "2022",
      title: "Innovation Leadership",
      description: "Introduced TeamBolt™ and SEO Checkmate™ frameworks, serving 19+ countries",
      achievement: "$100M+ ad spend managed"
    },
    {
      year: "2024",
      title: "Market Dominance",
      description: "Complete service suite with LaunchPad™ framework, industry-leading results",
      achievement: "147+ businesses transformed, $220M+ ad spend"
    }
  ]

  const teamMembers = [
    {
      name: "Leadership Team",
      role: "Strategic Vision",
      description: "20+ years combined experience in global business transformation and digital innovation",
      expertise: ["Business Strategy", "Global Operations", "Digital Transformation"]
    },
    {
      name: "Development Team",
      role: "Technical Excellence",
      description: "20+ expert developers specializing in modern web technologies and e-commerce solutions",
      expertise: ["Web Development", "E-commerce", "API Integration"]
    },
    {
      name: "Marketing Specialists",
      role: "Growth Architects",
      description: "Certified digital marketing experts managing $220M+ in ad spend across platforms",
      expertise: ["Google Ads", "Meta Marketing", "SEO Strategy"]
    },
    {
      name: "Operations Team",
      role: "Process Engineers",
      description: "Expert process optimizers saving 1,000+ hours monthly for clients worldwide",
      expertise: ["Process Automation", "SAP Integration", "Workflow Design"]
    }
  ]

  const globalPresence = [
    { country: "United States", clients: "45+", specialty: "SaaS & Tech" },
    { country: "United Kingdom", clients: "28+", specialty: "Manufacturing" },
    { country: "Canada", clients: "22+", specialty: "E-commerce" },
    { country: "Australia", clients: "18+", specialty: "Digital Marketing" },
    { country: "Singapore", clients: "15+", specialty: "Finance" },
    { country: "Germany", clients: "12+", specialty: "Automotive" },
    { country: "UAE", clients: "10+", specialty: "Real Estate" },
    { country: "Philippines", clients: "8+", specialty: "BPO Operations" }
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
              About Us
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Transforming Businesses
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Through Innovation
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-12 leading-relaxed max-w-3xl mx-auto">
              Global business transformation leader with proprietary frameworks delivering measurable results 
              across 19+ countries through cutting-edge technology and exceptional talent deployment.
            </p>
            
            <motion.div 
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 xl:gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <AnimatedCounter end={147} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
                <div className="text-xs sm:text-sm lg:text-base text-gray-400">Businesses Transformed</div>
              </div>
              <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <AnimatedCounter end={19} suffix="+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
                <div className="text-xs sm:text-sm lg:text-base text-gray-400">Countries Served</div>
              </div>
              <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <AnimatedCounter end={3201} className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
                <div className="text-xs sm:text-sm lg:text-base text-gray-400">Employees Deployed</div>
              </div>
              <div className="text-center p-4 sm:p-6 lg:p-8 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <AnimatedCounter end={220} prefix="$" suffix="M+" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2" />
                <div className="text-xs sm:text-sm lg:text-base text-gray-400">Ad Spend Managed</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-900/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="text-center mb-12 sm:mb-16">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
                Our Journey
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                From Vision to Global Impact
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
                Pioneering business transformation through proprietary frameworks and exceptional talent
              </p>
            </div>
            
            <motion.div 
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="space-y-6 sm:space-y-8">
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
                  Founded in 2015 with a revolutionary vision: <span className="text-indigo-400 font-semibold">transform businesses through strategic outsourcing and digital innovation.</span> What began as a startup with bold ambitions has evolved into a global transformation leader serving 19+ countries.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 my-8">
                  {[
                    { framework: "OPS Architect™", desc: "Process Automation" },
                    { framework: "EcomAscend™", desc: "E-commerce Growth" },
                    { framework: "GrowthEngine™", desc: "Digital Marketing" },
                    { framework: "TeamBolt™", desc: "Global Staffing" },
                    { framework: "SEO Checkmate™", desc: "Search Optimization" },
                    { framework: "LaunchPad™", desc: "Web Development" }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true, amount: 0.3 }}
                      className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/5 hover:border-indigo-500/30 transition-all"
                    >
                      <Badge className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white mb-2 text-xs">
                        {item.framework}
                      </Badge>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </motion.div>
                  ))}
                </div>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed">
                  Today, we&apos;re not just service providers—we&apos;re <span className="text-purple-400 font-semibold">strategic partners</span> in our clients&apos; success stories. With 147+ businesses transformed, $220M+ in ad spend managed, and 3,201+ professionals deployed, our frameworks have become industry standards for excellence.
                </p>
                
                <div className="flex items-center gap-3 pt-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-400" />
                  <p className="text-gray-300 text-sm sm:text-base">
                    Building lasting partnerships that drive unprecedented growth in the digital age
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-12 sm:py-16 lg:py-24">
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
              Our Evolution
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Milestones of Excellence
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Key achievements that shaped our journey to global leadership
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-600"></div>
              
              {milestones.map((milestone, index) => (
                <motion.div 
                  key={index} 
                  className={`relative flex items-center mb-8 lg:mb-12 ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'} lg:flex-row`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-4 sm:p-6 lg:p-8">
                      <div className="flex items-center gap-2 mb-3 sm:mb-4">
                        <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
                        <span className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{milestone.year}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-2 sm:mb-3">{milestone.title}</h3>
                      <p className="text-sm sm:text-base text-gray-300 mb-3 sm:mb-4 leading-relaxed">{milestone.description}</p>
                      <div className="flex items-center gap-2 text-xs sm:text-sm text-green-400 font-medium">
                        <Award className="w-4 h-4" />
                        {milestone.achievement}
                      </div>
                    </div>
                  </div>
                  {/* Timeline dot */}
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full border-4 border-slate-900 shadow-lg shadow-indigo-500/50"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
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
              Global Reach
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Worldwide Impact
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              Transforming businesses across 19+ countries with localized expertise and global standards
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <motion.div 
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <div className="flex items-center justify-center mb-8 sm:mb-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Globe className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-indigo-400" />
                </motion.div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                {globalPresence.map((presence, index) => (
                  <motion.div
                    key={index} 
                    className="text-center p-4 sm:p-6 lg:p-8 rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-white/5 hover:border-indigo-500/30 transition-all group"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: 0.4 + (index * 0.08),
                      ease: [0.25, 0.46, 0.45, 0.94]
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                  >
                    <MapPin className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-indigo-400 mx-auto mb-3 sm:mb-4 group-hover:text-indigo-300 transition-colors" />
                    <h4 className="font-semibold text-white text-sm sm:text-base lg:text-lg mb-1 sm:mb-2">{presence.country}</h4>
                    <p className="text-xs sm:text-sm text-indigo-400 font-medium mb-1">{presence.clients} Clients</p>
                    <p className="text-xs text-gray-400">{presence.specialty}</p>
                  </motion.div>
                ))}
              </div>
              
              <motion.div 
                className="mt-8 sm:mt-12 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  delay: 1.0,
                  ease: [0.25, 0.46, 0.45, 0.94]
                }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-full border border-indigo-500/30">
                  <Zap className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm text-indigo-300">19+ Countries & Growing</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-12 sm:py-16 lg:py-24">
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
              Expert Team
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Talent Behind Your Success
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
              World-class professionals delivering exceptional results through expertise and innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-6xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-6 sm:p-8 lg:p-10 h-full">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mr-4 sm:mr-6">
                      <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white">{member.name}</h3>
                      <p className="text-indigo-400 font-medium text-sm sm:text-base">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 mb-6 text-sm sm:text-base leading-relaxed">{member.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="outline" className="border-indigo-500/30 text-indigo-300 text-xs sm:text-sm px-2 sm:px-3 py-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Mission */}
      <section className="py-12 sm:py-16 lg:py-24 bg-slate-900/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="text-center mb-12 sm:mb-16 lg:mb-20">
              <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
                Our Core Principles
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Values That Drive Excellence
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
                The foundational principles guiding every transformation we deliver
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
              {[
                {
                  icon: Target,
                  title: "Mission-Driven",
                  description: "Transforming businesses through innovative solutions and exceptional talent deployment",
                  gradient: "from-indigo-600 to-purple-600"
                },
                {
                  icon: TrendingUp,
                  title: "Growth-Focused", 
                  description: "Delivering measurable results and driving sustainable business growth for our clients",
                  gradient: "from-purple-600 to-pink-600"
                },
                {
                  icon: Award,
                  title: "Excellence-Committed",
                  description: "Maintaining highest standards in service delivery and client satisfaction",
                  gradient: "from-pink-600 to-red-600"
                }
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-indigo-500/30 transition-all p-6 sm:p-8 lg:p-10 text-center h-full">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                      <value.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
                    </div>
                    <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-white mb-4">{value.title}</h3>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Ready to Transform Your Business?</h2>
            <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-12 text-white/90 max-w-3xl mx-auto leading-relaxed">
              Join 147+ businesses that have already transformed their operations with our expert solutions and proprietary frameworks
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-8 sm:mb-12">
              <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-100 text-sm sm:text-base px-6 sm:px-8 lg:px-10 py-3 sm:py-4 font-semibold shadow-2xl hover:scale-105 transition-transform" asChild>
                <Link href="/contact">
                  Schedule Free Consultation
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-indigo-600 text-sm sm:text-base px-6 sm:px-8 lg:px-10 py-3 sm:py-4 font-semibold backdrop-blur-sm" asChild>
                <Link href="/services">Explore Our Services</Link>
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                <span className="text-xs sm:text-sm break-all">support@expertsolutionoutsourcingbpo.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">Global Support Available 24/7</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Carousel */}
      <BlogCarousel 
        limit={4} 
        title="Company Insights & Stories" 
        subtitle="Follow our journey and discover the stories behind our business transformations"
      />

      <Footer />
    </div>
  )
}