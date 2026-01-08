'use client'

"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { CheckCircle, Users, Globe, DollarSign, Award, Calculator } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { AnimatedCounter } from "@/components/animated-counter"
import { BlogCarousel } from "@/components/blog-carousel"

const staffingStats = [
  { value: "3,201", label: "Employees Deployed", icon: Users },
  { value: "98%", label: "Satisfaction Rate", icon: Award },
  { value: "70-85%", label: "Cost Savings vs US", icon: DollarSign },
  { value: "24/7", label: "Support Available", icon: Globe }
]

const services = [
  {
    title: "Virtual Assistant Placement",
    description: "Highly skilled VAs for administrative, creative, and technical support roles.",
    features: ["Executive Assistants", "Customer Service", "Social Media Management", "Data Entry"]
  },
  {
    title: "Professional Staffing",
    description: "Experienced professionals for specialized roles across various industries.",
    features: ["IT Professionals", "Marketing Experts", "Financial Analysts", "Project Managers"]
  },
  {
    title: "Full Equipment Provision",
    description: "Complete setup including hardware, software, and workspace requirements.",
    features: ["Computer Equipment", "Software Licenses", "High-Speed Internet", "Ergonomic Setup"]
  },
  {
    title: "RPO Solutions",
    description: "Recruitment Process Outsourcing for scalable hiring and talent acquisition.",
    features: ["Candidate Sourcing", "Screening & Vetting", "Interview Coordination", "Onboarding Support"]
  }
]

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "TechCorp Solutions",
    location: "London, UK",
    industry: "SaaS",
    quote: "Expert Solution transformed our customer support operations. We've seen a 300% increase in efficiency and our customer satisfaction scores have never been higher. The TeamBolt™ framework is revolutionary.",
    results: "300% efficiency increase",
    image: "SM"
  },
  {
    name: "Jennifer Rodriguez",
    company: "Manufacturing Pro",
    location: "Toronto, Canada",
    industry: "Manufacturing",
    quote: "The quality of talent provided through TeamBolt™ has been exceptional. We've reduced operational costs by 75% while improving service quality.",
    results: "75% cost reduction",
    image: "JR"
  },
  {
    name: "David Thompson",
    company: "Digital Marketing Agency",
    location: "New York, USA",
    industry: "Marketing",
    quote: "Scaling our team was seamless with their RPO solutions. We hired 50+ qualified professionals in 3 months, saving us countless hours in recruitment.",
    results: "50+ hires in 3 months",
    image: "DT"
  }
]

const costComparison = [
  { role: "Customer Service Rep", usSalary: "$35,000", philippinesRate: "$7,000", savings: "80%" },
  { role: "Virtual Assistant", usSalary: "$45,000", philippinesRate: "$9,000", savings: "80%" },
  { role: "Marketing Specialist", usSalary: "$65,000", philippinesRate: "$13,000", savings: "80%" },
  { role: "IT Support", usSalary: "$55,000", philippinesRate: "$11,000", savings: "80%" },
  { role: "Project Manager", usSalary: "$85,000", philippinesRate: "$17,000", savings: "80%" },
  { role: "Executive Assistant", usSalary: "$75,000", philippinesRate: "$15,000", savings: "80%" }
]

export default function StaffingRPO() {
  const [selectedRole, setSelectedRole] = useState(costComparison[0])
  const [teamSize, setTeamSize] = useState(5)

  const calculateSavings = () => {
    const usAnnual = parseInt(selectedRole.usSalary.replace(/[$,]/g, ''))
    const phAnnual = parseInt(selectedRole.philippinesRate.replace(/[$,]/g, ''))
    const annualSavings = (usAnnual - phAnnual) * teamSize
    const monthlySavings = annualSavings / 12
    
    return {
      annual: annualSavings.toLocaleString(),
      monthly: monthlySavings.toLocaleString(),
      totalSavings: (annualSavings * 3).toLocaleString() // 3-year projection
    }
  }

  const savings = calculateSavings()

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-black isolate flex items-center">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Users className="w-4 h-4 mr-2 text-cyan-400" />
                TeamBolt™ Framework
              </div>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white mb-6 xl:mb-8 leading-tight">
                Scale Your Team with
                <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  World-Class Talent
                </span>
              </h1>
              
              <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
                Access 3,201+ pre-vetted professionals with 98% satisfaction rate. 
                Reduce costs by 70-85% while maintaining exceptional quality through our TeamBolt™ framework.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 xl:gap-6">
                <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Talent Discovery Call">
                  <Button className="bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-700 hover:to-blue-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105">
                    Book a Free Talent Discovery Call
                  </Button>
                </a>
                <Link href="#calculator">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                    Calculate Savings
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
               {staffingStats.map((stat, index) => (
                 <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 xl:p-8 border border-white/10">
                   <stat.icon className="w-8 h-8 text-cyan-400 mb-4" />
                   <div className="text-3xl xl:text-4xl font-bold text-white mb-2">
                     {stat.value === "3,201" ? (
                       <AnimatedCounter end={3201} gradient={true} />
                     ) : (
                       <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">{stat.value}</span>
                     )}
                   </div>
                   <div className="text-sm xl:text-base text-gray-400">{stat.label}</div>
                 </div>
               ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cost Calculator Section */}
      <section id="calculator" className="py-20 xl:py-24 2xl:py-32 bg-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18">
          <motion.div
            className="text-center mb-16 xl:mb-20 2xl:mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Cost <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Savings Calculator</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              See how much you can save by hiring talent through our TeamBolt™ framework.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10">
                <h3 className="text-2xl xl:text-3xl font-bold text-white mb-6 flex items-center">
                  <Calculator className="w-8 h-8 text-cyan-400 mr-3" />
                  Calculate Your Savings
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-white font-semibold mb-3">Select Role</label>
                    <select 
                      value={selectedRole.role}
                      onChange={(e) => setSelectedRole(costComparison.find(r => r.role === e.target.value) || costComparison[0])}
                      className="w-full bg-slate-800 border border-white/20 rounded-lg px-4 py-3 text-white focus:border-cyan-400 focus:outline-none"
                    >
                      {costComparison.map((role) => (
                        <option key={role.role} value={role.role}>{role.role}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-white font-semibold mb-3">Team Size</label>
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={teamSize}
                      onChange={(e) => setTeamSize(parseInt(e.target.value))}
                      className="w-full"
                    />
                    <div className="flex justify-between text-gray-400 text-sm mt-2">
                      <span>1</span>
                      <span className="text-cyan-400 font-bold">{teamSize} team members</span>
                      <span>50</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 rounded-2xl p-8 xl:p-10 2xl:p-12 border border-cyan-500/30">
                <h3 className="text-2xl xl:text-3xl font-bold text-white mb-6">Your Potential Savings</h3>
                
                <div className="space-y-6">
                  <div className="bg-slate-900/50 rounded-lg p-6">
                    <div className="text-sm text-gray-400 mb-2">Monthly Savings</div>
                    <div className="text-3xl xl:text-4xl font-bold text-cyan-400">${savings.monthly}</div>
                  </div>
                  
                  <div className="bg-slate-900/50 rounded-lg p-6">
                    <div className="text-sm text-gray-400 mb-2">Annual Savings</div>
                    <div className="text-3xl xl:text-4xl font-bold text-cyan-400">${savings.annual}</div>
                  </div>
                  
                  <div className="bg-slate-900/50 rounded-lg p-6">
                    <div className="text-sm text-gray-400 mb-2">3-Year Projection</div>
                    <div className="text-3xl xl:text-4xl font-bold text-cyan-400">${savings.totalSavings}</div>
                  </div>
                </div>
                
                <div className="mt-8">
                  <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Talent Discovery Call">
                    <Button className="w-full bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-700 hover:to-blue-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105">
                      Start Saving Today
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cost Comparison Table */}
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
              Philippines vs <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">US Rates</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Compare the cost savings while maintaining exceptional quality and expertise.
            </p>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-white/10">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left p-6 text-white font-semibold">Role</th>
                  <th className="text-center p-6 text-white font-semibold">US Annual Salary</th>
                  <th className="text-center p-6 text-white font-semibold">Philippines Rate</th>
                  <th className="text-center p-6 text-white font-semibold">Savings</th>
                </tr>
              </thead>
              <tbody>
                {costComparison.map((role, index) => (
                  <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="p-6 text-white font-medium">{role.role}</td>
                    <td className="p-6 text-center text-gray-300">{role.usSalary}</td>
                    <td className="p-6 text-center text-cyan-400 font-semibold">{role.philippinesRate}</td>
                    <td className="p-6 text-center">
                      <span className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 text-cyan-400 px-3 py-1 rounded-full font-semibold">
                        {role.savings}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
              Comprehensive <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Staffing Solutions</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              End-to-end staffing services from talent acquisition to complete team setup.
            </p>
          </motion.div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-10 2xl:gap-12">
             {services.map((service, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-cyan-500/30 transition-colors duration-300"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.05 }}
               >
                <h3 className="text-xl xl:text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-300">
                      <CheckCircle className="w-5 h-5 text-cyan-400 mr-3 flex-shrink-0" />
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
              Client <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
              Hear from businesses that have transformed their operations with TeamBolt™.
            </p>
          </motion.div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
             {testimonials.map((testimonial, index) => (
               <motion.div
                 key={index}
                 className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-cyan-500/30 transition-colors duration-300"
                 initial={{ opacity: 0, y: 30 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 + index * 0.05 }}
               >
                <blockquote className="text-gray-300 mb-6 leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>
                
                <div className="bg-gradient-to-r from-cyan-600/20 to-blue-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                  <span className="text-cyan-400 font-semibold">{testimonial.results}</span>
                </div>

                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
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
       <section className="py-20 xl:py-24 2xl:py-32 bg-gradient-to-r from-cyan-900/50 to-blue-900/50">
         <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 text-center">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.6, ease: "easeOut" }}
             >
            <h2 className="text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-6 xl:mb-8">
              Ready to Build Your Dream Team?
            </h2>
            <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 mb-8 xl:mb-10 leading-relaxed">
              Join businesses saving 70-85% on operational costs while maintaining 98% satisfaction rates. 
              Schedule your free talent discovery call today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Talent Discovery Call">
                <Button className="bg-gradient-to-r from-cyan-700 to-blue-700 hover:from-cyan-700 hover:to-blue-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105">
                  Book a Free Talent Discovery Call
                </Button>
              </a>
              <a href="mailto:support@expertsolutionoutsourcingbpo.com?subject=Staffing Portfolio">
                <Button variant="secondary" className="border border-white/20 text-white bg-white/10 hover:bg-white/20 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300">
                  View Talent Portfolio
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <BlogCarousel 
        limit={4} 
        title="Related Insights" 
        subtitle="Learn about global staffing solutions and workforce optimization"
      />

      <Footer />
    </div>
  )
}