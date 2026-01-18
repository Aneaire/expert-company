'use client'

import Link from 'next/link'
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center mb-6 inline-block">
              <img 
                src="/white_logo.png" 
                alt="DigitalStudio" 
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed mb-6">
              Transforming businesses globally through innovative frameworks, cutting-edge technology, and exceptional talent deployment across 19+ countries.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white text-sm">𝕏</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white text-sm">in</span>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                <span className="text-white text-sm">gh</span>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/services/marketing" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link href="/services/staffing" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  Global Staffing
                </Link>
              </li>
              <li>
                <Link href="/services/software-development" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  Software Development
                </Link>
              </li>
              <li>
                <Link href="/services/seo" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link href="/services/transformation" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  Business Transformation
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  E-commerce Solutions
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Connect</h3>
            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="mailto:support@expertsolutionoutsourcingbpo.com" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 break-all text-sm">
                  support@expertsolutionoutsourcingbpo.com
                </a>
              </li>
              <li>
                <span className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 text-sm">
                  Global Support Available
                </span>
              </li>
              <li>
                <Link href="/contact" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="block px-3 py-2 min-h-[44px] text-gray-300 hover:text-white transition-colors hover:bg-white/5 rounded-lg">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/chat">
                  <Button 
                    size="default"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/30 transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/50"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                      </span>
                      Live Chat
                    </span>
                  </Button>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Expert Solution Outsourcing. Transforming businesses worldwide.
          </p>
        </div>
      </div>
    </footer>
  )
}