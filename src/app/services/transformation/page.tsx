"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Clock, Zap, Globe, TrendingUp } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"
import { BlogCarousel } from "@/components/blog-carousel"

const transformationStats = [
  { value: "147+", label: "Businesses Transformed", icon: TrendingUp },
  { value: "1,000+", label: "Hours Saved Monthly", icon: Clock },
  { value: "98%", label: "Client Satisfaction", icon: CheckCircle },
  { value: "19+", label: "Countries Served", icon: Globe }
]

const services = [
  {
    title: "Process Mapping & Optimization",
    description: "Comprehensive analysis of your current workflows to identify bottlenecks and optimization opportunities.",
    features: ["Workflow Analysis", "Bottleneck Identification", "Process Documentation", "Performance Metrics"]
  },
  {
    title: "Automation Implementation",
    description: "Deploy cutting-edge automation tools like Zapier and Make to streamline repetitive tasks.",
    features: ["Zapier Integration", "Make.com Workflows", "Custom API Solutions", "RPA Implementation"]
  },
  {
    title: "SAP & ERP Integration",
    description: "Seamless integration with your existing enterprise systems for unified operations.",
    features: ["SAP S/4HANA", "Oracle NetSuite", "Microsoft Dynamics", "Custom ERP Solutions"]
  },
  {
    title: "Leadership & Team Training",
    description: "Empower your team with the skills and knowledge to sustain transformation gains.",
    features: ["Change Management", "Process Training", "Leadership Development", "Continuous Improvement"]
  }
]

const testimonials = [
  {
    name: "Jennifer Rodriguez",
    company: "Manufacturing Pro",
    location: "Toronto, Canada",
    industry: "Manufacturing",
    quote: "The OPS Architect™ framework saved us over 1,000 hours monthly in manual processes. Their automation expertise has completely transformed how we operate.",
    results: "1,000+ hours saved monthly",
    image: "JR"
  },
  {
    name: "Sarah Mitchell",
    company: "TechCorp Solutions",
    location: "London, UK",
    industry: "SaaS",
    quote: "Expert Solution transformed our customer support operations. We've seen a 300% increase in efficiency and our customer satisfaction scores have never been higher.",
    results: "300% efficiency increase",
    image: "SM"
  },
  {
    name: "Hans Mueller",
    company: "AutoParts GmbH",
    location: "Berlin, Germany",
    industry: "Automotive",
    quote: "The process optimization and SAP integration was seamless. Our production efficiency increased by 45% within the first quarter.",
    results: "45% production efficiency increase",
    image: "HM"
  }
]

const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description: "Deep dive into your current processes, systems, and pain points to create a comprehensive transformation roadmap."
  },
  {
    step: "02", 
    title: "Strategy Design",
    description: "Develop customized OPS Architect™ framework tailored to your specific business needs and industry requirements."
  },
  {
    step: "03",
    title: "Implementation",
    description: "Execute transformation plan with phased rollout, ensuring minimal disruption to ongoing operations."
  },
  {
    step: "04",
    title: "Optimization & Scale",
    description: "Continuous monitoring, refinement, and scaling of successful processes across your organization."
  }
]

export default function BusinessTransformation() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Zap className="w-4 h-4 mr-2 text-purple-400" />
                OPS Architect™ Framework
              </div>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 xl:mb-8 leading-tight">
                Transform Your Business with
                <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Process Automation Excellence
                </span>
              </h1>
              
              <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
                Streamline operations, eliminate bottlenecks, and scale efficiently with our proven OPS Architect™ methodology. 
                Join 147+ businesses that have transformed their operations and saved thousands of hours monthly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 xl:gap-6">
                <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Business Transformation Consultation">
                  <Button className="bg-gradient-to-r from-purple-700 to-cyan-700 hover:from-purple-700 hover:to-cyan-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                    Book a Transformation Call
                  </Button>
                </a>
                <Link href="#process">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                    View Our Process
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
               {transformationStats.map((stat, index) => (
                 <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 xl:p-8 border border-white/10">
                   <stat.icon className="w-8 h-8 text-purple-400 mb-4" />
                   <div className="text-3xl xl:text-4xl font-bold text-white mb-2">
                     {stat.value === "147+" ? (
                       <AnimatedCounter end={147} suffix="+" gradient={true} />
                     ) : stat.value === "1,000+" ? (
                       <AnimatedCounter end={1000} suffix="+" gradient={true} />
                     ) : stat.value === "19+" ? (
                       <AnimatedCounter end={19} suffix="+" gradient={true} />
                     ) : (
                       <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">{stat.value}</span>
                     )}
                   </div>
                   <div className="text-sm xl:text-base text-gray-400">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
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
              Comprehensive <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Transformation Services</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              End-to-end business transformation solutions from process analysis to full automation implementation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-10 2xl:gap-12">
             {services.map((service, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-purple-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-b from-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Our <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">OPS Architect™</span> Process
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              A proven 4-phase methodology that ensures successful business transformation with measurable results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 xl:gap-10 2xl:gap-12">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-2xl p-8 xl:p-10 2xl:p-12 border border-purple-500/30 h-full">
                  <div className="text-4xl xl:text-5xl font-bold text-purple-400 mb-4">{step.step}</div>
                  <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{step.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{step.description}</p>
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
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Success <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Stories</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Real results from businesses that have transformed their operations with OPS Architect™.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {testimonials.map((testimonial, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-purple-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-purple-400 font-semibold">{testimonial.results}</span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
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
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-purple-900/50 to-cyan-900/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
              Join 147+ businesses that have already transformed their operations with OPS Architect™. 
              Schedule your free consultation today and discover how much time and resources you can save.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Business Transformation Consultation">
                <Button className="bg-gradient-to-r from-purple-700 to-cyan-700 hover:from-purple-700 hover:to-cyan-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105">
                  Schedule Free Consultation
                </Button>
              </a>
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Business Transformation Case Studies">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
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
        subtitle="Discover business transformation strategies and case studies"
      />

      <Footer />
    </div>
  )
}