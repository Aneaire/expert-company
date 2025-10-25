'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="Expert Solution Outsourcing"
                width={160}
                height={70}
                className="object-contain"
              />
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-black hover:text-red-600 transition-colors font-medium">
              Home
            </Link>
            <Link href="/services" className="text-black hover:text-red-600 transition-colors font-medium">
              Services
            </Link>
            <Link href="/about" className="text-black hover:text-red-600 transition-colors font-medium">
              About
            </Link>
            <Link href="/contact" className="text-black hover:text-red-600 transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium">
            Get Started
          </button>
        </div>
      </div>
    </header>
  )
}