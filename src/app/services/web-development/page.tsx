"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Code, Globe, Zap, Monitor } from "lucide-react"
import Link from "next/link"
import { AnimatedCounter } from "@/components/animated-counter"
import { BlogCarousel } from "@/components/blog-carousel"

const webDevStats = [
  { value: "1,431", label: "Websites Built", icon: Globe },
  { value: "20+", label: "Expert Developers", icon: Code },
  { value: "99.9%", label: "Uptime Guarantee", icon: Monitor },
  { value: "19+", label: "Countries Served", icon: Globe }
]

const services = [
  {
    title: "Custom Web Development",
    description: "Tailored web applications built with modern frameworks and cutting-edge technologies.",
    features: ["React/Next.js", "Node.js", "Python/Django", "PHP/Laravel"]
  },
  {
    title: "E-commerce Development",
    description: "Powerful online stores with seamless payment integration and inventory management.",
    features: ["Shopify Plus", "Custom E-commerce", "Payment Integration", "Inventory Systems"]
  },
  {
    title: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android devices.",
    features: ["React Native", "Flutter", "iOS Native", "Android Native"]
  },
  {
    title: "Web Hosting & Maintenance",
    description: "Reliable hosting solutions with ongoing maintenance and support services.",
    features: ["Cloud Hosting", "24/7 Support", "Security Updates", "Performance Monitoring"]
  },
  {
    title: "Platform Migrations",
    description: "Seamless migration from legacy systems to modern platforms without downtime.",
    features: ["Data Migration", "SEO Preservation", "Zero Downtime", "Rollback Protection"]
  },
  {
    title: "API Development",
    description: "Custom API solutions for integrating third-party services and internal systems.",
    features: ["REST APIs", "GraphQL", "Webhook Integration", "API Documentation"]
  }
]

const portfolio = [
  {
    title: "SaaS Platform",
    industry: "Technology",
    description: "Enterprise SaaS platform with real-time collaboration and advanced analytics.",
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    url: "#",
    image: "SaaS"
  },
  {
    title: "E-commerce Marketplace",
    industry: "Retail",
    description: "Multi-vendor marketplace with advanced filtering and payment processing.",
    tech: ["Next.js", "Stripe", "MongoDB", "Vercel"],
    url: "#",
    image: "ECOM"
  },
  {
    title: "Healthcare Portal",
    industry: "Healthcare",
    description: "HIPAA-compliant patient management system with telemedicine capabilities.",
    tech: ["React", "Python", "MySQL", "Docker"],
    url: "#",
    image: "HEALTH"
  },
  {
    title: "Financial Dashboard",
    industry: "Finance",
    description: "Real-time financial analytics platform with custom reporting tools.",
    tech: ["Vue.js", "Node.js", "Redis", "Azure"],
    url: "#",
    image: "FIN"
  },
  {
    title: "Educational Platform",
    industry: "Education",
    description: "Online learning management system with video streaming and assessments.",
    tech: ["Next.js", "Python", "AWS", "Cloudflare"],
    url: "#",
    image: "EDU"
  },
  {
    title: "Real Estate Platform",
    industry: "Real Estate",
    description: "Property listing platform with virtual tours and mortgage calculators.",
    tech: ["React", "PHP", "MySQL", "DigitalOcean"],
    url: "#",
    image: "REALESTATE"
  }
]

const testimonials = [
  {
    name: "Emma Watson",
    company: "StartupHub",
    location: "Sydney, Australia",
    industry: "Technology",
    quote: "The LaunchPad™ team built our entire platform from scratch. 1,431 websites built and they delivered ours on time with exceptional quality. Highly recommended!",
    results: "Launched in record time",
    image: "EW"
  },
  {
    name: "David Thompson",
    company: "Digital Marketing Agency",
    location: "New York, USA",
    industry: "Marketing",
    quote: "Their custom development solutions transformed our agency operations. The API integrations saved us 20+ hours weekly.",
    results: "20+ hours saved weekly",
    image: "DT"
  },
  {
    name: "Michael Chen",
    company: "Global Retail Group",
    location: "Singapore",
    industry: "E-commerce",
    quote: "Our e-commerce platform migration was seamless with zero downtime. Sales increased by 40% in the first month.",
    results: "40% sales increase",
    image: "MC"
  }
]

const techStack = [
  { category: "Frontend", technologies: ["React", "Next.js", "Vue.js", "Angular", "TypeScript"] },
  { category: "Backend", technologies: ["Node.js", "Python", "PHP", "Java", "Go"] },
  { category: "Database", technologies: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Elasticsearch"] },
  { category: "Cloud", technologies: ["AWS", "Google Cloud", "Azure", "Vercel", "DigitalOcean"] }
]

export default function WebDevelopment() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Code className="w-4 h-4 mr-2 text-green-400" />
                LaunchPad™ Framework
              </div>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 xl:mb-8 leading-tight">
                Build Powerful Digital
                <span className="block bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  Solutions with LaunchPad™
                </span>
              </h1>
              
              <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
                1,431 websites built by 20+ expert developers. Our LaunchPad™ framework delivers 
                exceptional web applications with cutting-edge technology and reliable performance.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 xl:gap-6">
                <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Tech Consultation">
                  <Button className="bg-gradient-to-r from-green-700 to-emerald-700 hover:from-green-700 hover:to-emerald-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105">
                    Book a Free Tech Consultation
                  </Button>
                </a>
                <Link href="#portfolio">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                    View Portfolio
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
               {webDevStats.map((stat, index) => (
                 <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 xl:p-8 border border-white/10">
                   <stat.icon className="w-8 h-8 text-green-400 mb-4" />
                   <div className="text-3xl xl:text-4xl font-bold text-white mb-2">
                     {stat.value === "1,431" ? (
                       <AnimatedCounter end={1431} gradient={true} />
                     ) : stat.value === "20+" ? (
                       <AnimatedCounter end={20} suffix="+" gradient={true} />
                     ) : stat.value === "19+" ? (
                       <AnimatedCounter end={19} suffix="+" gradient={true} />
                     ) : (
                       <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">{stat.value}</span>
                     )}
                   </div>
                   <div className="text-sm xl:text-base text-gray-400">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Featured <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Explore our latest projects showcasing technical excellence and innovative solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {portfolio.map((project, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-green-500/30 transition-colors duration-300 group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-green-400 font-semibold">{project.industry}</span>
                </div>
                
                <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <div className="text-sm text-gray-400 mb-3">Technologies</div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="bg-slate-800 text-green-400 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    {project.image}
                  </div>
                  <a 
                    href={project.url}
                    className="text-green-400 hover:text-green-300 font-semibold text-sm flex items-center"
                  >
                    View Project
                    <Zap className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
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
              Our <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Tech Stack</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Cutting-edge technologies to build scalable, secure, and high-performance applications.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-10 2xl:gap-12">
             {techStack.map((category, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-green-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <h3 className="text-xl xl:text-2xl font-bold text-white mb-6">{category.category}</h3>
                <div className="space-y-3">
                  {category.technologies.map((tech, techIndex) => (
                    <div key={techIndex} className="flex items-center text-gray-300">
                      <CheckCircle className="w-4 h-4 text-green-400 mr-3 flex-shrink-0" />
                      <span>{tech}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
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
              Development <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive web development solutions from concept to deployment and maintenance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {services.map((service, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-green-500/30 transition-colors duration-300"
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
              Client <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Hear from businesses that have launched successful projects with LaunchPad™.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {testimonials.map((testimonial, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-green-500/30 transition-colors duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.05 }}
              >
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                <div className="bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-green-400 font-semibold">{testimonial.results}</span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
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
      <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-green-900/50 to-emerald-900/50">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Ready to Build Your Next Project?
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
              Join 1,431+ successful projects built with LaunchPad™. 
              Schedule your free tech consultation and bring your vision to life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Tech Consultation">
                <Button className="bg-gradient-to-r from-green-700 to-emerald-700 hover:from-green-700 hover:to-emerald-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105">
                  Book a Free Tech Consultation
                </Button>
              </a>
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Development Portfolio">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                  View Full Portfolio
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <BlogCarousel 
        limit={4} 
        title="Related Insights" 
        subtitle="Explore web development trends and best practices"
      />

      <Footer />
    </div>
  )
}