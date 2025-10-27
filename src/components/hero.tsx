'use client'

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { motion } from "framer-motion"
import { AnimatedCounter } from "./animated-counter"
// import { ThreeDNetwork } from "./3d-network"

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black isolate">
 {/* Optimized noise texture overlay */}
      <div 
        className="hero-noise absolute inset-0 opacity-15 mix-blend-screen pointer-events-none overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundSize: '300px 300px',
          backgroundPosition: 'center',
          animation: 'noise 3s ease-in-out infinite'
        }}
      />
      
      {/* Subtle grain layer */}
      <div 
        className="hero-noise absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grainFilter'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.9' numOctaves='4' result='turbulence'/%3E%3CfeColorMatrix in='turbulence' type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grainFilter)' opacity='0.4'/%3E%3C/svg%3E")`,
          backgroundSize: '250px 250px',
          backgroundPosition: 'center',
          animation: 'grain 4s ease-in-out infinite'
        }}
      />
      {/* Three.js 3D Network - Commented out for future use */}
      {/* <ThreeDNetwork /> */}
      
      {/* Subtle ambient lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full filter blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-cyan-500/10 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
       <div className="relative z-10 flex items-center justify-center min-h-screen px-6 sm:px-8 lg:px-12 xl:px-16 2xl:px-18 py-16 xl:py-20 2xl:py-24">
        <div className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 lg:py-4 mb-6 sm:mb-8 lg:mb-10 xl:mb-12 text-xs sm:text-sm lg:text-base xl:text-base font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 sm:w-2 sm:h-2 lg:w-3 lg:h-3 xl:w-3 xl:h-3 bg-green-400 rounded-full mr-2 sm:mr-3 lg:mr-4 animate-pulse"></span>
              Trusted by 500+ Businesses Across 19+ Countries
            </div>
          </motion.div>
          
          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white mb-6 sm:mb-8 lg:mb-10 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            Transform Your Business with
            <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Expert Outsourcing Solutions
            </span>
          </motion.h1>
          
          <motion.p
            className="text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl text-gray-300 mb-8 sm:mb-12 lg:mb-16 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            Streamline operations, scale marketing, and accelerate growth with our proprietary frameworks. 
            From process automation to global staffing, we deliver measurable results that transform businesses worldwide.
          </motion.p>
          

          
          {/* Statistics Dashboard */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 xl:gap-8 2xl:gap-10 mb-12 sm:mb-16 lg:mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={147} suffix="+" gradient={true} />
              </div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Businesses Transformed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-2">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">$220M+</span>
              </div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Ad Spend Managed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-2">
                <AnimatedCounter end={3201} gradient={true} />
              </div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Employees Deployed</div>
            </div>
            <div className="text-center p-4 sm:p-6 lg:p-8 xl:p-10 2xl:p-12 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10">
              <div className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold text-white mb-2">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">19+</span>
              </div>
              <div className="text-xs sm:text-sm lg:text-base text-gray-400">Countries Served</div>
            </div>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 xl:gap-8 2xl:gap-10 justify-center items-center mb-20 xl:mb-24 2xl:mb-32"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-6 xl:px-8 2xl:px-10 py-3 xl:py-4 2xl:py-5 text-base xl:text-lg font-semibold rounded-xl shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 transform hover:scale-105 min-w-[160px] xl:min-w-[180px] 2xl:min-w-[200px]">
                Start Your Project
              </Button>
            </Link>
            <Link href="/services">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white backdrop-blur-sm px-6 xl:px-8 2xl:px-10 py-3 xl:py-4 2xl:py-5 text-base xl:text-lg font-semibold rounded-xl transition-all duration-300 bg-transparent min-w-[160px] xl:min-w-[180px] 2xl:min-w-[200px]">
                Explore Our Work
              </Button>
            </Link>
          </motion.div>
          

        </div>
      </div>
    </section>
  )
}