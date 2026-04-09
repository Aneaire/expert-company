'use client'

import { motion } from "framer-motion"
import Link from "next/link"

const services = [
  {
    title: "Digital Marketing",
    framework: "GrowthEngine™",
    description: "$220M+ ad spend managed with 4.7x average ROAS. Multi-platform campaigns across Google, Meta, TikTok with proven conversion funnels.",
    href: "/services/marketing",
    stats: "4.7x ROAS",
    number: "01",
  },
  {
    title: "Global Staffing",
    framework: "TeamBolt™",
    description: "3,201 employees deployed with 98% satisfaction rate. Professional staffing solutions with 70-85% cost savings vs US rates.",
    href: "/services/staffing",
    stats: "98% Satisfaction",
    number: "02",
  },
  {
    title: "Software Development",
    framework: "BuildForge™",
    description: "1,500+ applications built by 25+ expert developers. Web, mobile, and cross-platform solutions with ongoing support.",
    href: "/services/software-development",
    stats: "1,500+ Apps Built",
    number: "03",
  },
  {
    title: "Business Transformation",
    framework: "OPS Architect™",
    description: "147+ businesses automated with custom AI agents and LLM workflows. Save 1,000+ hours monthly and cut operational costs by 40%+.",
    href: "/services/transformation",
    stats: "147+ Transformed",
    number: "04",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } }
}

export function ServiceCards() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Expertise</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Proprietary frameworks built for results
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-sm lg:text-right">
            Proven systems delivering measurable impact across 19+ countries.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div key={service.number} variants={itemVariants}>
              <Link
                href={service.href}
                className="group flex flex-col h-full bg-background p-8 lg:p-10 hover:bg-surface transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="text-xs font-mono text-muted-foreground tracking-widest">{service.number}</span>
                  <span className="text-xs font-semibold text-brand bg-brand/10 px-3 py-1">{service.stats}</span>
                </div>

                <div className="flex-1">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">{service.framework}</p>
                  <h3 className="font-display text-xl lg:text-2xl font-bold text-foreground mb-4 group-hover:text-brand transition-colors duration-[var(--duration-fast)]">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
                    {service.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-8 text-sm font-semibold text-brand">
                  <span>Learn more</span>
                  <svg
                    className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-[var(--duration-fast)]"
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
