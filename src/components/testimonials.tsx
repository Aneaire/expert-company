'use client'

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    company: "TechCorp Solutions",
    location: "London, UK",
    industry: "SaaS",
    image: "/images/testimonial-1.jpg",
    quote: "Expert Solution transformed our customer support operations. We&apos;ve seen a 300% increase in efficiency and our customer satisfaction scores have never been higher. The TeamBolt™ framework is revolutionary.",
    rating: 5,
    results: "300% efficiency increase"
  },
  {
    name: "Michael Chen",
    company: "Global Retail Group",
    location: "Singapore",
    industry: "E-commerce",
    image: "/images/testimonial-2.jpg",
    quote: "Our e-commerce revenue went from $4,500 to $180,000 in just 5 months with their EcomAscend™ system. The ROI has been absolutely phenomenal for our business.",
    rating: 5,
    results: "$4,500 → $180,000 in 5 months"
  },
  {
    name: "Jennifer Rodriguez",
    company: "Manufacturing Pro",
    location: "Toronto, Canada",
    industry: "Manufacturing",
    image: "/images/testimonial-3.jpg",
    quote: "The OPS Architect™ framework saved us over 1,000 hours monthly in manual processes. Their automation expertise has completely transformed how we operate.",
    rating: 5,
    results: "1,000+ hours saved monthly"
  },
  {
    name: "David Thompson",
    company: "Digital Marketing Agency",
    location: "New York, USA",
    industry: "Marketing",
    image: "/images/testimonial-4.jpg",
    quote: "Managing $220M+ in ad spend across multiple platforms, their GrowthEngine™ system delivers consistent 4.7x ROAS for our clients. Simply outstanding.",
    rating: 5,
    results: "4.7x average ROAS"
  },
  {
    name: "Hans Mueller",
    company: "AutoParts GmbH",
    location: "Berlin, Germany",
    industry: "Automotive",
    image: "/images/testimonial-5.jpg",
    quote: "Their SEO Checkmate™ strategy got us 300+ Page #1 rankings. Our organic traffic increased by 450% in just 6 months. Incredible results.",
    rating: 5,
    results: "300+ Page #1 rankings"
  },
  {
    name: "Emma Watson",
    company: "StartupHub",
    location: "Sydney, Australia",
    industry: "Technology",
    image: "/images/testimonial-6.jpg",
    quote: "The LaunchPad™ team built our entire platform from scratch. 1,431 websites built and they delivered ours on time with exceptional quality. Highly recommended!",
    rating: 5,
    results: "Launched in record time"
  }
]

export function Testimonials() {
  return (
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
            Trusted by <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">500+ Businesses</span> Worldwide
          </h2>
          <p className="text-lg xl:text-xl 2xl:text-2xl text-gray-300 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied clients across 19+ countries have to say about their transformation journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 2xl:gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-8 xl:p-10 2xl:p-12 border border-white/10 hover:border-purple-500/30"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ 
                borderColor: "rgba(168, 85, 247, 0.3)",
                transition: { duration: 0.3 }
              }}
            >
              {/* Rating Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-gray-300 mb-6 leading-relaxed text-sm xl:text-base">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Results Highlight */}
              <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-lg px-4 py-2 mb-6 inline-block">
                <span className="text-purple-400 font-semibold text-sm xl:text-base">
                  {testimonial.results}
                </span>
              </div>

              {/* Client Info */}
              <div className="flex items-center">
                <div className="w-12 h-12 xl:w-14 xl:h-14 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg xl:text-xl mr-4">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm xl:text-base">{testimonial.name}</div>
                  <div className="text-gray-400 text-xs xl:text-sm">{testimonial.company}</div>
                  <div className="text-gray-500 text-xs xl:text-sm">{testimonial.location} • {testimonial.industry}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16 xl:mt-20 2xl:mt-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-2xl p-8 xl:p-12 2xl:p-16 border border-purple-500/30">
            <h3 className="text-2xl xl:text-3xl 2xl:text-4xl font-bold text-white mb-4 xl:mb-6">
              Ready to Join Our Success Stories?
            </h3>
            <p className="text-gray-300 mb-8 xl:mb-10 text-lg xl:text-xl max-w-2xl mx-auto">
              Transform your business with our proven frameworks and expert team. Schedule your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 xl:gap-6 justify-center">
              <a 
                href="mailto:support@expertsolutionoutsourcingbpo.com"
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 text-center"
              >
                Schedule Free Consultation
              </a>
              <a 
                href="mailto:support@expertsolutionoutsourcingbpo.com"
                className="border border-white/20 text-white hover:bg-white/10 backdrop-blur-sm px-8 xl:px-10 py-3 xl:py-4 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300 text-center"
              >
                Get Portfolio & Case Studies
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}