"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Search, TrendingUp, Globe } from "lucide-react"
import Link from "next/link"

const seoStats = [
  { value: "732", label: "Websites Optimized", icon: Globe },
  { value: "300+", label: "Page #1 Rankings", icon: Search },
  { value: "450%", label: "Traffic Increase", icon: TrendingUp },
  { value: "19+", label: "Countries Served", icon: Globe }
]

const services = [
  {
    title: "On-Page SEO",
    description: "Comprehensive optimization of website content, meta tags, and internal linking structure.",
    features: ["Content Optimization", "Meta Tags", "Internal Linking", "Schema Markup"]
  },
  {
    title: "Technical SEO",
    description: "Deep technical optimization to ensure search engines can crawl and index your site effectively.",
    features: ["Site Speed", "Mobile Optimization", "XML Sitemaps", "Robots.txt"]
  },
  {
    title: "Off-Page SEO",
    description: "Strategic link building and digital PR to boost domain authority and rankings.",
    features: ["Link Building", "Digital PR", "Brand Mentions", "Citation Building"]
  },
  {
    title: "Content Strategy",
    description: "Data-driven content creation that targets high-value keywords and user intent.",
    features: ["Keyword Research", "Content Calendar", "Blog Creation", "Landing Pages"]
  },
  {
    title: "Local SEO",
    description: "Optimization for local search results and Google Business Profile management.",
    features: ["Google Business Profile", "Local Citations", "Reviews Management", "Local Content"]
  },
  {
    title: "Analytics & Reporting",
    description: "Comprehensive tracking and reporting to measure SEO performance and ROI.",
    features: ["Rank Tracking", "Traffic Analysis", "Conversion Tracking", "Monthly Reports"]
  }
]

const rankingExamples = [
  { keyword: "digital marketing agency", position: "#1", traffic: "12,500/month", competition: "High" },
  { keyword: "ecommerce development", position: "#1", traffic: "8,200/month", competition: "High" },
  { keyword: "business process automation", position: "#2", traffic: "6,800/month", competition: "Medium" },
  { keyword: "virtual assistant services", position: "#1", traffic: "15,300/month", competition: "High" },
  { keyword: "SEO optimization company", position: "#3", traffic: "9,100/month", competition: "Very High" },
  { keyword: "web development services", position: "#1", traffic: "18,700/month", competition: "High" }
]

const testimonials = [
  {
    name: "Hans Mueller",
    company: "AutoParts GmbH",
    location: "Berlin, Germany",
    industry: "Automotive",
    quote: "Their SEO Checkmate™ strategy got us 300+ Page #1 rankings. Our organic traffic increased by 450% in just 6 months. Incredible results.",
    results: "300+ Page #1 rankings",
    image: "HM"
  },
  {
    name: "Emma Watson",
    company: "StartupHub",
    location: "Sydney, Australia",
    industry: "Technology",
    quote: "We went from page 5 to #1 for our main keyword in 4 months. The technical SEO expertise and content strategy is unmatched.",
    results: "Page 5 to #1 in 4 months",
    image: "EW"
  },
  {
    name: "Michael Chen",
    company: "Global Retail Group",
    location: "Singapore",
    industry: "E-commerce",
    quote: "Our e-commerce site traffic tripled after implementing their SEO strategy. Sales from organic search increased by 380%.",
    results: "380% organic sales increase",
    image: "MC"
  }
]

const processSteps = [
  {
    step: "01",
    title: "SEO Audit & Analysis",
    description: "Comprehensive technical audit, competitor analysis, and keyword research to identify opportunities."
  },
  {
    step: "02",
    title: "Strategy Development",
    description: "Custom SEO Checkmate™ strategy tailored to your industry, goals, and competitive landscape."
  },
  {
    step: "03",
    title: "Implementation",
    description: "Execute on-page, technical, and off-page optimizations with continuous monitoring."
  },
  {
    step: "04",
    title: "Monitoring & Scaling",
    description: "Track rankings, analyze performance, and scale successful strategies across your site."
  }
]

export default function SEOServices() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Search className="w-4 h-4 mr-2 text-orange-400" />
                SEO Checkmate™ Framework
              </div>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 xl:mb-8 leading-tight">
                Dominate Search with
                <span className="block bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                  Proven SEO Excellence
                </span>
              </h1>
              
              <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
                732 websites optimized with 300+ Page #1 rankings. Our SEO Checkmate™ framework delivers 
                consistent results through technical excellence and strategic optimization.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 xl:gap-6">
                <a href="mailto:hello@expertsolutionbpo.com?subject=Free SEO Audit">
                  <Button className="bg-gradient-to-r from-orange-700 to-red-700 hover:from-orange-700 hover:to-red-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105">
                    Get a Free SEO Audit
                  </Button>
                </a>
                <Link href="#rankings">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                    View Live Rankings
                  </Button>
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
            >
              {seoStats.map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 xl:p-8 border border-white/10">
                  <stat.icon className="w-8 h-8 text-orange-400 mb-4" />
                  <div className="text-3xl xl:text-4xl font-bold text-white mb-2">
                    <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">{stat.value}</span>
                  </div>
                  <div className="text-sm xl:text-base text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Live Rankings Section */}
      <section id="rankings" className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Live <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Ranking Results</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Real examples of keywords we&apos;ve ranked #1 for our clients across competitive industries.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-semibold">Keyword</th>
                  <th className="text-center p-6 text-white font-semibold">Position</th>
                  <th className="text-center p-6 text-white font-semibold">Monthly Traffic</th>
                  <th className="text-center p-6 text-white font-semibold">Competition</th>
                </tr>
              </thead>
              <tbody>
                {rankingExamples.map((example, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6 text-white font-medium">{example.keyword}</td>
                    <td className="p-6 text-center">
                      <span className={`inline-block px-3 py-1 rounded-full font-bold ${
                        example.position === "#1" 
                          ? "bg-gradient-to-r from-green-600/20 to-emerald-600/20 text-green-400" 
                          : example.position === "#2"
                          ? "bg-gradient-to-r from-blue-600/20 to-cyan-600/20 text-blue-400"
                          : "bg-gradient-to-r from-orange-600/20 to-red-600/20 text-orange-400"
                      }`}>
                        {example.position}
                      </span>
                    </td>
                    <td className="p-6 text-center text-gray-300">{example.traffic}</td>
                    <td className="p-6 text-center">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        example.competition === "Very High" 
                          ? "bg-red-600/20 text-red-400"
                          : example.competition === "High"
                          ? "bg-orange-600/20 text-orange-400"
                          : "bg-yellow-600/20 text-yellow-400"
                      }`}>
                        {example.competition}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Our <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">SEO Checkmate™</span> Process
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              A proven 4-phase methodology that ensures consistent ranking improvements and sustainable growth.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10 2xl:gap-12">
              {processSteps.map((step, index) => (
                 <motion.div
                   key={index}
                   className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-orange-500/30 transition-colors duration-300"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.05 }}
               >
                 <div className="text-4xl xl:text-5xl font-bold text-orange-400 mb-4">{step.step}</div>
                 <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{step.title}</h3>
                 <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              SEO <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Real results from websites that have achieved top rankings with SEO Checkmate™.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {testimonials.map((testimonial, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-orange-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                <div className="bg-gradient-to-r from-orange-600/20 to-red-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-orange-400 font-semibold">{testimonial.results}</span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.company}</div>
                    <div className="text-gray-500 text-xs">{testimonial.location} • {testimonial.industry}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-orange-900/50 to-red-900/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Ready to Dominate Search Results?
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
              Join 732+ websites that have achieved top rankings with SEO Checkmate™. 
              Get your free SEO audit and discover your ranking potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a href="mailto:hello@expertsolutionbpo.com?subject=Free SEO Audit">
                <Button className="bg-gradient-to-r from-orange-700 to-red-700 hover:from-orange-700 hover:to-red-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 transform hover:scale-105">
                  Get a Free SEO Audit
                </Button>
              </a>
              <a href="mailto:Support@expertsolutionbpo.com?subject=SEO Case Studies">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                  Request Case Studies
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}