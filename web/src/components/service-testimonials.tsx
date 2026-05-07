'use client'

import { motion } from 'framer-motion'
import { ReviewProviderLogo } from '@/components/review-provider-logo'
import type { Review } from '@/lib/reviews-data'

interface ServiceTestimonialsProps {
  reviews: Review[]
  framework: string
}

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

export function ServiceTestimonials({ reviews, framework }: ServiceTestimonialsProps) {
  if (reviews.length === 0) return null

  return (
    <section className="py-20 sm:py-28 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Client Reviews</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              What {framework} Clients Say
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-widest">Reviewed on</span>
            <ReviewProviderLogo provider="google" className="w-5 h-5 opacity-60" />
            <ReviewProviderLogo provider="yelp" className="w-5 h-5 opacity-60" />
            <ReviewProviderLogo provider="facebook" className="w-5 h-5 opacity-60" />
          </div>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {reviews.map((review, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="bg-background p-8 lg:p-10 h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-brand fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <ReviewProviderLogo provider={review.provider} className="w-5 h-5 opacity-60" />
                </div>

                <blockquote className="text-foreground leading-relaxed mb-6 flex-1 text-base">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-brand flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                    {review.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{review.name}</div>
                    <div className="text-muted-foreground text-xs">{review.company}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
