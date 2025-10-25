'use client'

import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center mb-4 bg-white p-2 rounded-lg inline-block hover:scale-105 transition-transform duration-300">
              <Image
                src="/logo.png"
                alt="Expert Solution Outsourcing"
                width={160}
                height={70}
                className="object-contain"
              />
            </Link>
            <p className="text-gray-300 max-w-md">
              Your trusted partner for professional outsourcing solutions. We deliver excellence in every project.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors hover:translate-x-1 duration-200 inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-2 text-gray-300">
              <li>contact@expertsolution.com</li>
              <li>+1 (555) 123-4567</li>
              <li>Mon-Fri: 9AM-6PM EST</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Expert Solution Outsourcing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}