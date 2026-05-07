'use client'

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import type { ServiceDataBase } from "@/lib/services-data"

interface ServicesPageClientProps {
  services: ServiceDataBase[]
  processSteps: {
    step: string
    title: string
    description: string
  }[]
}

export function ServicesPageClient({ services, processSteps }: ServicesPageClientProps) {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Services</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Transform your business with proprietary frameworks
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Proven systems that deliver measurable results across 19+ countries. From digital marketing
              to global staffing, our specialized expertise transforms businesses worldwide.
            </p>
          </div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] as [number, number, number, number], delay: 0.2 }}
          >
            {[
              { end: 147, suffix: "+", label: "Businesses Transformed" },
              { end: 220, prefix: "$", suffix: "M+", label: "Ad Spend Managed" },
              { end: 3201, label: "Employees Deployed" },
              { end: 19, suffix: "+", label: "Countries Served" },
            ].map((stat, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <div className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2 tabular-nums">
                  <AnimatedCounter end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services list */}
      {services.map((service, index) => (
        <section
          key={index}
          className={`py-20 sm:py-28 ${index % 2 === 0 ? 'bg-surface' : 'bg-background'} border-t border-border`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              viewport={{ once: true, amount: 0.3 }}
            >
              {/* Content */}
              <div>
                <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">{service.framework}</p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
                  {service.title}
                </h2>
                <div className="inline-block border border-brand text-brand text-sm font-semibold px-4 py-2 mb-6">
                  {service.stats}
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                  {service.description}
                </p>

                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-foreground uppercase tracking-widest mb-4">Key Features</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6">
                    {service.features.slice(0, 5).map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-brand rounded-full mt-2 flex-shrink-0"></span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <Link href={`/services/${service.slug}`}>
                  <button className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
              </div>

              {/* Visual */}
              <div className="border border-border p-12 lg:p-16 flex flex-col items-center justify-center text-center bg-background">
                <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-4">{service.framework}</p>
                <div className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-2">{service.stats}</div>
                <div className="text-muted-foreground text-sm">Proven Results</div>
              </div>
            </motion.div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="py-20 sm:py-28 bg-surface border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Process</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              How we transform your business
            </h2>
            <p className="text-muted-foreground text-lg mt-4 leading-relaxed">
              A systematic approach using our proven frameworks and methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="bg-background p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="font-display text-4xl font-bold text-border mb-6">{step.step}</div>
                <h3 className="font-display text-lg font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
