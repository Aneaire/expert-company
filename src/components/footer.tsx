'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-black text-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full filter blur-3xl"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center mb-6 inline-block">
              <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/20">
                <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  DigitalStudio
                </span>
              </div>
            </Link>
            <p className="text-gray-300 max-w-md leading-relaxed mb-6">
              We craft extraordinary digital experiences that push the boundaries of web development and design excellence.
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
                <Link href="/services/3d-web" className="text-gray-300 hover:text-white transition-colors">
                  3D Web Experiences
                </Link>
              </li>
              <li>
                <Link href="/services/ui-ux" className="text-gray-300 hover:text-white transition-colors">
                  Advanced UI/UX
                </Link>
              </li>
              <li>
                <Link href="/services/performance" className="text-gray-300 hover:text-white transition-colors">
                  Performance Optimization
                </Link>
              </li>
              <li>
                <Link href="/services/creative" className="text-gray-300 hover:text-white transition-colors">
                  Creative Development
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Connect</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="hover:text-white transition-colors cursor-pointer">hello@digitalstudio.com</li>
              <li className="hover:text-white transition-colors cursor-pointer">+1 (555) 123-4567</li>
              <li className="hover:text-white transition-colors cursor-pointer">Available 24/7</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-16 pt-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 Digital Excellence Studio. Crafting the future of web.
          </p>
        </div>
      </div>
    </footer>
  )
}