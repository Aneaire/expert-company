"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, ShoppingCart, TrendingUp, Globe, Package, BarChart } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"
import { BlogCarousel } from "@/components/blog-carousel"

const ecommerceStats = [
  { value: "120", label: "Ecommerce Brands", icon: ShoppingCart },
  { value: "$180K", label: "Max Revenue (5mo)", icon: TrendingUp },
  { value: "4,000%", label: "ROI Achieved", icon: BarChart },
  { value: "24/7", label: "Support Available", icon: Globe }
]

const services = [
  {
    title: "Shopify Store Development",
    description: "Complete Shopify store setup with custom themes, apps, and optimization for maximum conversions.",
    features: ["Custom Theme Design", "App Integration", "Mobile Optimization", "Performance Tuning"]
  },
  {
    title: "Amazon Marketplace Setup",
    description: "Professional Amazon seller account setup with product listing optimization and brand registry.",
    features: ["Product Listing", "Brand Registry", "FBA Setup", "Advertising Campaigns"]
  },
  {
    title: "E-commerce Ads Management",
    description: "Strategic ad campaigns across Facebook, Google, and Amazon with proven ROAS optimization.",
    features: ["Facebook Ads", "Google Shopping", "Amazon PPC", "Retargeting Campaigns"]
  },
  {
    title: "Conversion Rate Optimization",
    description: "Data-driven CRO strategies to increase conversion rates and average order value.",
    features: ["A/B Testing", "User Experience", "Checkout Optimization", "Analytics Setup"]
  },
  {
    title: "Inventory Management",
    description: "Streamlined inventory systems with real-time tracking and automated reordering.",
    features: ["Real-time Tracking", "Automated Reordering", "Multi-channel Sync", "Forecasting"]
  },
  {
    title: "Customer Service Integration",
    description: "24/7 customer support with integrated helpdesk and live chat solutions.",
    features: ["24/7 Support", "Live Chat", "Helpdesk Setup", "Multi-channel Support"]
  }
]

const successStory = {
  title: "From $4,500 to $180,000 in 5 Months",
  description: "How one e-commerce brand achieved 4,000% ROI with EcomAscend™",
  metrics: [
    { label: "Initial Monthly Revenue", value: "$4,500" },
    { label: "Current Monthly Revenue", value: "$180,000" },
    { label: "Growth Period", value: "5 Months" },
    { label: "ROI", value: "4,000%" }
  ],
  timeline: [
    { month: "Month 1", achievement: "Store setup and initial product launch" },
    { month: "Month 2", achievement: "Facebook ads campaign optimization" },
    { month: "Month 3", achievement: "Amazon marketplace integration" },
    { month: "Month 4", achievement: "Conversion rate optimization" },
    { month: "Month 5", achievement: "Scaled to $180K monthly revenue" }
  ]
}

const testimonials = [
  {
    name: "Michael Chen",
    company: "Global Retail Group",
    location: "Singapore",
    industry: "E-commerce",
    quote: "Our e-commerce revenue went from $4,500 to $180,000 in just 5 months with their EcomAscend™ system. The ROI has been absolutely phenomenal for our business.",
    results: "$4,500 → $180,000 in 5 months",
    image: "MC"
  },
  {
    name: "Emma Watson",
    company: "Fashion Forward",
    location: "Sydney, Australia",
    industry: "Fashion Retail",
    quote: "The Shopify development and Amazon integration was seamless. Our conversion rate increased by 250% and we're now profitable in 3 countries.",
    results: "250% conversion rate increase",
    image: "EW"
  },
  {
    name: "David Thompson",
    company: "Tech Gadgets Inc",
    location: "New York, USA",
    industry: "Electronics",
    quote: "Their ad management expertise is unmatched. We went from struggling to break even to achieving 8x ROAS across all platforms.",
    results: "8x ROAS achieved",
    image: "DT"
  }
]

const platforms = [
  { name: "Shopify", icon: "🛒", description: "Complete store development and optimization" },
  { name: "Amazon", icon: "📦", description: "Marketplace setup and advertising management" },
  { name: "Facebook", icon: "👥", description: "Social media advertising and retargeting" },
  { name: "Google", icon: "🔍", description: "Shopping ads and search campaign management" }
]

export default function EcommerceSolutions() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Package className="w-4 h-4 mr-2 text-emerald-400" />
                EcomAscend™ Framework
              </div>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 xl:mb-8 leading-tight">
                Scale Your E-commerce
                <span className="block bg-gradient-to-r from-emerald-400 to-pink-400 bg-clip-text text-transparent">
                  Business to New Heights
                </span>
              </h1>
              
              <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
                From $4,500 to $180,000 in 5 months. Our EcomAscend™ framework has helped 120+ e-commerce brands 
                achieve explosive growth through strategic store development, advertising, and optimization.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 xl:gap-6">
                <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=E-commerce Strategy Call">
                  <Button className="bg-gradient-to-r from-emerald-700 to-pink-700 hover:from-emerald-700 hover:to-pink-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105">
                    Book Your Free Strategy Call
                  </Button>
                </a>
                <Link href="#success-story">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                    View Success Story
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
               {ecommerceStats.map((stat, index) => (
                 <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 xl:p-8 border border-white/10">
                   <stat.icon className="w-8 h-8 text-emerald-400 mb-4" />
                   <div className="text-3xl xl:text-4xl font-bold text-white mb-2">
                     {stat.value === "120" ? (
                       <AnimatedCounter end={120} gradient={true} />
                     ) : stat.value === "19+" ? (
                       <AnimatedCounter end={19} suffix="+" gradient={true} />
                     ) : (
                       <span className="bg-gradient-to-r from-emerald-400 to-pink-400 bg-clip-text text-transparent">{stat.value}</span>
                     )}
                   </div>
                   <div className="text-sm xl:text-base text-gray-400">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Success Story Section */}
      <section id="success-story" className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              {successStory.title}
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              {successStory.description}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="bg-gradient-to-r from-emerald-600/20 to-pink-600/20 rounded-2xl p-8 xl:p-10 2xl:p-12 border border-emerald-500/30">
                <h3 className="text-2xl xl:text-3xl font-bold text-white mb-6">Key Metrics</h3>
                <div className="grid grid-cols-2 gap-6">
                  {successStory.metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl xl:text-3xl font-bold text-emerald-400 mb-2">{metric.value}</div>
                      <div className="text-sm xl:text-base text-gray-300">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10">
                <h3 className="text-2xl xl:text-3xl font-bold text-white mb-6">Growth Timeline</h3>
                <div className="space-y-4">
                  {successStory.timeline.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <div className="bg-emerald-500 text-white text-sm font-bold px-3 py-1 rounded-full mr-4 flex-shrink-0">
                        {item.month}
                      </div>
                      <div className="text-gray-300">{item.achievement}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Comprehensive <span className="bg-gradient-to-r from-emerald-400 to-pink-400 bg-clip-text text-transparent">E-commerce Solutions</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              End-to-end e-commerce services from store development to scaling your revenue.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {services.map((service, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-emerald-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-emerald-400 mr-3 flex-shrink-0" />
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
      <section className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Platform <span className="bg-gradient-to-r from-emerald-400 to-pink-400 bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              We specialize in all major e-commerce platforms to ensure your business reaches maximum potential.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8">
             {platforms.map((platform, index) => (
               <motion.div
                  key={index}
                  className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-4 xl:p-6 border border-white/10 hover:border-emerald-500/30 transition-colors duration-300"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.05 }}
               >
                 <div className="bg-gradient-to-r from-emerald-600/20 to-pink-600/20 rounded-xl p-4 xl:p-6 border border-emerald-500/30 h-full">
                  <div className="text-5xl xl:text-6xl mb-4">{platform.icon}</div>
                  <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{platform.name}</h3>
                  <p className="text-gray-300 leading-relaxed">{platform.description}</p>
                </div>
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
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              E-commerce <span className="bg-gradient-to-r from-emerald-400 to-pink-400 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Real results from e-commerce businesses that have scaled with EcomAscend™.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {testimonials.map((testimonial, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-emerald-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                <div className="bg-gradient-to-r from-emerald-600/20 to-pink-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-emerald-400 font-semibold">{testimonial.results}</span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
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
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-emerald-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Ready to Scale Your E-commerce Business?
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
              Join 120+ e-commerce brands that have transformed their revenue with EcomAscend™. 
              Schedule your free strategy call and discover your growth potential.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=E-commerce Strategy Call">
                <Button className="bg-gradient-to-r from-emerald-700 to-pink-700 hover:from-emerald-700 hover:to-pink-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105">
                  Book Your Free Strategy Call
                </Button>
              </a>
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=E-commerce Portfolio">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                  View Portfolio
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <BlogCarousel 
        limit={4} 
        title="Related Insights" 
        subtitle="Learn about e-commerce success strategies and growth tactics"
      />

      <Footer />
    </div>
  )
}