'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"

const services = [
  {
    title: "IT Consulting",
    description: "Strategic technology guidance to transform your business operations and drive digital innovation.",
    icon: "💻",
    href: "/services/it-consulting"
  },
  {
    title: "Software Development",
    description: "Custom software solutions tailored to your specific business needs and requirements.",
    icon: "🚀",
    href: "/services/software-development"
  },
  {
    title: "Cloud Solutions",
    description: "Comprehensive cloud migration and management services for scalable business growth.",
    icon: "☁️",
    href: "/services/cloud-solutions"
  },
  {
    title: "Cybersecurity",
    description: "Advanced security measures to protect your digital assets and ensure compliance.",
    icon: "🔒",
    href: "/services/cybersecurity"
  }
]

export function ServiceCards() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-black mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive outsourcing solutions to help your business thrive in the digital age.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300 group h-full">
                <CardHeader className="text-center">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <CardTitle className="text-black text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-gray-600 mb-6">
                    {service.description}
                  </CardDescription>
                  <Link href={service.href}>
                    <Button 
                      variant="outline" 
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent transition-colors duration-300"
                    >
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}