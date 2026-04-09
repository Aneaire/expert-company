'use client'

import { motion } from "framer-motion"
import { BookingWidget } from "@/components/booking-widget"

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "TechCorp Solutions",
    location: "London, UK",
    industry: "SaaS",
    quote: "Expert Solution transformed our customer support operations. We've seen a 300% increase in efficiency and our customer satisfaction scores have never been higher. The TeamBolt™ framework is revolutionary.",
    results: "300% efficiency increase"
  },
  {
    name: "Jennifer Rodriguez",
    company: "Manufacturing Pro",
    location: "Toronto, Canada",
    industry: "Manufacturing",
    quote: "The OPS Architect™ AI automation saved us over 1,000 hours monthly. Their AI agents handle everything from document processing to reporting — it's like having a tireless digital workforce.",
    results: "1,000+ hours saved monthly"
  },
  {
    name: "David Thompson",
    company: "Digital Marketing Agency",
    location: "New York, USA",
    industry: "Marketing",
    quote: "Managing $220M+ in ad spend across multiple platforms, their GrowthEngine™ system delivers consistent 4.7x ROAS for our clients. Simply outstanding.",
    results: "4.7x average ROAS"
  },
  {
    name: "Emma Watson",
    company: "StartupHub",
    location: "Sydney, Australia",
    industry: "Technology",
    quote: "The team built our entire platform from scratch and delivered on time with exceptional quality. Highly recommended for anyone looking for reliable software development.",
    results: "Launched in record time"
  }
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

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Client Results</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Trusted by 500+ businesses worldwide
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-sm">
            What our clients across 19+ countries say about their transformation journey.
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border mb-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="bg-background p-8 lg:p-10 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-brand fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="text-foreground leading-relaxed mb-6 flex-1 text-base lg:text-lg">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Result highlight */}
                <div className="border-l-2 border-brand pl-4 mb-6">
                  <span className="text-sm font-semibold text-brand">{testimonial.results}</span>
                </div>

                {/* Client info */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                    <div className="text-muted-foreground text-xs">{testimonial.company} · {testimonial.location}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <BookingWidget />
      </div>
    </section>
  )
}
