'use client'

import { motion } from "framer-motion"
import { BookingWidget } from "@/components/booking-widget"
import { ReviewProviderLogo } from "@/components/review-provider-logo"
import { getHomepageReviews } from "@/lib/reviews-data"

const testimonials = getHomepageReviews()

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
    <section className="pt-0 pb-20 sm:pb-28 lg:pb-32 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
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

        {/* Provider trust bar */}
        <div className="flex flex-wrap items-center gap-6 mb-12 pb-12 border-b border-border">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Reviewed on</span>
          <div className="flex items-center gap-2">
            <ReviewProviderLogo provider="google" className="w-5 h-5" />
            <span className="text-sm font-medium text-foreground">Google</span>
          </div>
          <div className="flex items-center gap-2">
            <ReviewProviderLogo provider="yelp" className="w-5 h-5" />
            <span className="text-sm font-medium text-foreground">Yelp</span>
          </div>
          <div className="flex items-center gap-2">
            <ReviewProviderLogo provider="facebook" className="w-5 h-5" />
            <span className="text-sm font-medium text-foreground">Facebook</span>
          </div>
          <div className="flex items-center gap-1 ml-auto">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-brand fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-sm font-semibold text-foreground ml-2">5.0</span>
            <span className="text-sm text-muted-foreground ml-1">average</span>
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border mb-0"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="bg-background p-8 lg:p-10 h-full flex flex-col">
                {/* Provider + Stars */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-0.5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-brand fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <ReviewProviderLogo provider={testimonial.provider} className="w-5 h-5 opacity-60" />
                </div>

                <blockquote className="text-foreground leading-relaxed mb-6 flex-1 text-base">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Client info */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{testimonial.name}</div>
                    <div className="text-muted-foreground text-xs">{testimonial.company}</div>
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
