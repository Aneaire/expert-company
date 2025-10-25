'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

const services = [
  {
    title: "3D Web Experiences",
    description: "Immersive Three.js and WebGL applications that captivate and engage your audience.",
    icon: "🎨",
    gradient: "from-purple-500 to-pink-500",
    href: "/services/3d-web"
  },
  {
    title: "Advanced UI/UX",
    description: "Cutting-edge interfaces with fluid animations and intuitive user interactions.",
    icon: "✨",
    gradient: "from-cyan-500 to-blue-500",
    href: "/services/ui-ux"
  },
  {
    title: "Performance Optimization",
    description: "Lightning-fast applications optimized for seamless user experiences.",
    icon: "⚡",
    gradient: "from-green-500 to-emerald-500",
    href: "/services/performance"
  },
  {
    title: "Creative Development",
    description: "Innovative solutions that push the boundaries of web technology.",
    icon: "🚀",
    gradient: "from-orange-500 to-red-500",
    href: "/services/creative"
  }
]

export function ServiceCards() {
  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
            Our Expertise
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Services That
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Inspire</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We specialize in creating digital experiences that blend cutting-edge technology with stunning visual design.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Card className={`relative bg-gradient-to-br ${service.gradient} p-0.5 rounded-2xl h-full group cursor-pointer`}>
                <div className="bg-slate-900 rounded-2xl p-6 h-full border border-white/10 backdrop-blur-sm">
                  <CardHeader className="text-center pb-4">
                    <motion.div 
                      className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-3xl shadow-lg`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {service.icon}
                    </motion.div>
                    <CardTitle className="text-white text-xl font-bold">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-300 mb-6 leading-relaxed">
                      {service.description}
                    </CardDescription>
                    <Link href={service.href}>
                      <Button 
                        variant="outline" 
                        className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-6 py-2 rounded-xl transition-all duration-300 w-full bg-transparent"
                      >
                        Explore Service
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}