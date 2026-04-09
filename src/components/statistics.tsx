'use client'

import { motion } from "framer-motion"
import { AnimatedCounter } from "./animated-counter"

const stats = [
  { end: 147, suffix: "+", label: "Businesses Transformed" },
  { end: 220, prefix: "$", suffix: "M+", label: "Ad Spend Managed" },
  { end: 3201, label: "Employees Deployed" },
  { end: 19, suffix: "+", label: "Countries Served" },
]

export function Statistics() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-lg">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Impact</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Numbers that speak for themselves
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-sm">
            Real results from real businesses. Our frameworks deliver measurable impact across industries.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
          viewport={{ once: true, amount: 0.3 }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="bg-background p-8 lg:p-10">
              <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-2 tabular-nums">
                <AnimatedCounter
                  end={stat.end}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="flex flex-col lg:flex-row gap-6 lg:gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] as [number, number, number, number], delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <img
            src="/images/Ads Performance and Results.png"
            alt="Ads Performance and Results"
            className="w-full lg:w-1/2 max-w-2xl"
          />
          <img
            src="/images/Ads Performance and Results 2.png"
            alt="Ads Performance and Results 2"
            className="w-full lg:w-1/2 max-w-2xl"
          />
        </motion.div>
      </div>
    </section>
  )
}
