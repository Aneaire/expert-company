'use client'

import { motion } from "framer-motion"
import { AnimatedCounter } from "./animated-counter"

export function Statistics() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-900 via-purple-900/20 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-4 sm:mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full mr-2"></span>
            Our Impact
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
            Numbers That <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Speak</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real results from real businesses. Our proprietary frameworks deliver measurable impact across industries.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 sm:gap-4 lg:grid-cols-4 gap-4 lg:gap-6 xl:gap-8 2xl:gap-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2">
              <AnimatedCounter end={147} suffix="+" gradient={true} />
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-gray-400">Businesses Transformed</div>
          </div>
          <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">$220M+</span>
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-gray-400">Ad Spend Managed</div>
          </div>
          <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2">
              <AnimatedCounter end={3201} gradient={true} />
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-gray-400">Employees Deployed</div>
          </div>
          <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
            <div className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-2">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">19+</span>
            </div>
            <div className="text-xs sm:text-sm lg:text-base text-gray-400">Countries Served</div>
          </div>
        </motion.div>

        <motion.div
          className="mt-16 flex flex-col lg:flex-row gap-8 justify-center items-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <img 
            src="/images/Ads Performance and Results.png" 
            alt="Ads Performance and Results"
            className="w-full lg:w-1/2 max-w-2xl rounded-lg shadow-lg"
          />
          <img 
            src="/images/Ads Performance and Results 2.png" 
            alt="Ads Performance and Results 2"
            className="w-full lg:w-1/2 max-w-2xl rounded-lg shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  )
}