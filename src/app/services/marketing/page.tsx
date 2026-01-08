"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, TrendingUp, Globe, BarChart, Target, DollarSign } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"
import { BlogCarousel } from "@/components/blog-carousel"

const marketingStats = [
  { value: "$220M+", label: "Ad Spend Managed", icon: DollarSign },
  { value: "4.7x", label: "Average ROAS", icon: BarChart },
  { value: "500+", label: "Campaigns Managed", icon: Target },
  { value: "19+", label: "Countries Served", icon: Globe }
]

const services = [
  {
    title: "Google Ads Management",
    description: "Strategic Google Ads campaigns with advanced targeting, bidding optimization, and conversion tracking.",
    features: ["Search Campaigns", "Display Ads", "YouTube Advertising", "Performance Max"]
  },
  {
    title: "Meta (Facebook/Instagram) Ads",
    description: "Comprehensive social media advertising with audience targeting and creative optimization.",
    features: ["Facebook Ads", "Instagram Campaigns", "Audience Targeting", "A/B Testing"]
  },
  {
    title: "TikTok Advertising",
    description: "Viral marketing campaigns on TikTok with creative content and influencer partnerships.",
    features: ["TikTok Ads", "Creative Content", "Influencer Marketing", "Trend Analysis"]
  },
  {
    title: "Social Media Management",
    description: "Complete social media strategy with content creation, community management, and growth optimization.",
    features: ["Content Strategy", "Community Management", "Growth Hacking", "Analytics Reporting"]
  },
  {
    title: "Conversion Funnel Building",
    description: "End-to-end funnel creation from awareness to conversion with optimization at each stage.",
    features: ["Landing Pages", "Email Sequences", "Retargeting", "Analytics Setup"]
  },
  {
    title: "Marketing Analytics",
    description: "Deep-dive analytics and reporting to optimize campaign performance and ROI.",
    features: ["Performance Tracking", "ROI Analysis", "A/B Testing", "Custom Dashboards"]
  }
]

const caseStudies = [
  {
    company: "SaaS Tech Company",
    industry: "Software",
    challenge: "Low lead quality and high CPL",
    solution: "Implemented multi-channel funnel with advanced targeting",
    results: "6.2x ROAS, 45% CPL reduction",
    duration: "6 months"
  },
  {
    company: "E-commerce Fashion Brand",
    industry: "Retail",
    challenge: "Stagnant sales growth",
    solution: "Full-funnel Meta and Google campaigns",
    results: "5.8x ROAS, 180% revenue increase",
    duration: "4 months"
  },
  {
    company: "B2B Service Provider",
    industry: "Professional Services",
    challenge: "Limited brand awareness",
    solution: "LinkedIn and content marketing strategy",
    results: "4.1x ROAS, 300% lead growth",
    duration: "8 months"
  }
]



const platforms = [
  { name: "Google Ads", icon: "🔍", description: "Search, display, and YouTube advertising" },
  { name: "Meta Ads", icon: "👥", description: "Facebook and Instagram advertising" },
  { name: "TikTok Ads", icon: "🎵", description: "Short-form video advertising" },
  { name: "LinkedIn Ads", icon: "💼", description: "B2B professional advertising" }
]

export default function DigitalMarketing() {
  return (
    <div className="min-h-screen bg-slate-900 pt-20">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-16 sm:py-20 lg:py-24 xl:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 mb-6 sm:mb-8 lg:mb-10 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-purple-400" />
                GrowthEngine™ Framework
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-6 sm:mb-8 lg:mb-10 leading-tight">
                Dominate Your Market with
                <span className="block bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Strategic Digital Marketing
                </span>
              </h1>
              
              <p className="text-lg sm:text-xl lg:text-2xl xl:text-2xl 2xl:text-3xl text-gray-300 mb-8 sm:mb-10 lg:mb-12 leading-relaxed max-w-2xl">
                Managing $220M+ in ad spend with 4.7x average ROAS. Our GrowthEngine™ framework delivers 
                consistent results across Google, Meta, TikTok, and all major platforms.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 lg:gap-8">
                <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Digital Marketing Strategy Call">
                  <Button className="bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-700 hover:to-pink-700 text-white px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 text-base sm:text-lg lg:text-xl font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                    Book a Free Strategy Call
                  </Button>
                </a>
                <Link href="#case-studies">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 sm:px-10 lg:px-12 py-3 sm:py-4 lg:py-5 text-base sm:text-lg lg:text-xl font-semibold rounded-xl transition-all duration-300">
                    View Case Studies
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-2 gap-4 sm:gap-6 lg:gap-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
               {marketingStats.map((stat, index) => (
                 <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 border border-white/10 hover:bg-white/10 transition-colors">
                   <stat.icon className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-purple-400 mb-4 sm:mb-6" />
                   <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-3">
                     {stat.value === "500+" ? (
                       <AnimatedCounter end={500} suffix="+" gradient={true} />
                     ) : stat.value === "19+" ? (
                       <AnimatedCounter end={19} suffix="+" gradient={true} />
                     ) : (
                       <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">{stat.value}</span>
                     )}
                   </div>
                   <div className="text-sm sm:text-base lg:text-lg text-gray-400">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-16 sm:py-20 lg:py-24 xl:py-32 2xl:py-40 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            className="text-center mb-12 sm:mb-16 lg:mb-20 xl:mb-24 2xl:mb-32"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 sm:mb-8 lg:mb-10">
              Proven <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Case Studies</span>
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl xl:text-2xl 2xl:text-3xl text-gray-300 max-w-4xl mx-auto">
              Real results from businesses that have achieved exceptional ROAS with GrowthEngine™.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
             {caseStudies.map((study, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-8 sm:p-10 lg:p-12 xl:p-14 border border-white/10 hover:border-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg px-4 py-2 sm:px-5 sm:py-3 mb-6 sm:mb-8 inline-block">
                  <span className="text-purple-400 font-semibold text-sm sm:text-base lg:text-lg">{study.industry}</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6">{study.company}</h3>
                
                <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
                  <div>
                    <div className="text-sm sm:text-base text-gray-400 mb-2 font-medium">Challenge</div>
                    <div className="text-gray-300 text-base sm:text-lg leading-relaxed">{study.challenge}</div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base text-gray-400 mb-2 font-medium">Solution</div>
                    <div className="text-gray-300 text-base sm:text-lg leading-relaxed">{study.solution}</div>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-lg px-4 py-3 sm:px-5 sm:py-4 mb-4 sm:mb-6">
                  <div className="text-purple-400 font-bold text-lg sm:text-xl lg:text-2xl">{study.results}</div>
                </div>
                
                <div className="text-sm sm:text-base text-gray-400 font-medium">Duration: {study.duration}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 lg:py-20 xl:py-24 2xl:py-32 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            className="text-center mb-8 sm:mb-12 lg:mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
              Comprehensive <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Marketing Services</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Full-service digital marketing solutions from strategy to execution and optimization.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 xl:gap-12">
             {services.map((service, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 xl:p-12 border border-white/10 hover:border-purple-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base">{service.description}</p>
                <ul className="space-y-2 sm:space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300 text-sm sm:text-base">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 mr-2 sm:mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-12 sm:py-16 lg:py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          <motion.div
            className="text-center mb-8 sm:mb-12 lg:mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
              Platform <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              We master all major advertising platforms to maximize your reach and ROI.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 xl:gap-12">
              {platforms.map((platform, index) => (
                 <motion.div
                   key={index}
                   className="bg-slate-900/50 backdrop-blur-sm rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-10 xl:p-12 border border-white/10 hover:border-purple-500/30 transition-colors duration-300"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.05 }}
               >
                 <div className="text-4xl sm:text-5xl lg:text-5xl xl:text-6xl mb-3 sm:mb-4">{platform.icon}</div>
                 <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-white mb-3 sm:mb-4">{platform.name}</h3>
                 <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{platform.description}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-4 sm:mb-6 lg:mb-8">
              Ready to Scale Your Marketing?
            </h2>
            <p className="text-base sm:text-lg lg:text-xl xl:text-xl 2xl:text-2xl text-gray-300 mb-6 sm:mb-8 lg:mb-10 leading-relaxed">
              Join businesses achieving 4.7x average ROAS with our GrowthEngine™ framework. 
              Schedule your free strategy call and discover your growth potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center">
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Digital Marketing Strategy Call">
                <Button className="bg-gradient-to-r from-purple-700 to-pink-700 hover:from-purple-700 hover:to-pink-700 text-white px-6 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                  Book a Free Strategy Call
                </Button>
              </a>
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Marketing Case Studies">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-6 sm:px-8 lg:px-10 py-2 sm:py-3 lg:py-4 text-sm sm:text-base lg:text-lg font-semibold rounded-xl transition-all duration-300">
                  Request Case Studies
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <BlogCarousel 
        limit={4} 
        title="Related Insights" 
        subtitle="Discover how our marketing services are transforming businesses worldwide"
      />

      <Footer />
    </div>
  )
}