'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const transition = { duration: 0.3, ease: "easeOut" as const }

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = ['Home', 'Services', 'Blogs', 'About']

  return (
    <header className="fixed top-0 w-full z-50 bg-background/95 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <Link href="/" className="flex items-center">
            <Image
              src="/white_logo.png"
              alt="Expert Solution Outsourcing"
              width={128}
              height={40}
              className="w-30 sm:w-32 md:w-40 h-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                className="px-3 py-2 text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] text-sm lg:text-base font-medium rounded-md hover:bg-secondary"
              >
                {item}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link href="/contact" className="hidden md:block">
            <button className="bg-brand hover:bg-brand-hover text-primary-foreground px-4 lg:px-6 py-2 lg:py-2.5 text-sm lg:text-base font-semibold transition-colors duration-[var(--duration-fast)]">
              Start Project
            </button>
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground p-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={transition}
            className="md:hidden bg-background border-t border-border"
          >
            <div className="px-4 sm:px-6 py-4">
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item}
                    href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                    className="text-muted-foreground hover:text-foreground transition-colors font-medium text-lg py-3 px-3 rounded-md hover:bg-secondary min-h-[44px]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item}
                  </Link>
                ))}
                <div className="pt-3 border-t border-border mt-2">
                  <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full bg-brand hover:bg-brand-hover text-primary-foreground px-6 py-3 font-semibold transition-colors duration-[var(--duration-fast)] min-h-[44px]">
                      Start Project
                    </button>
                  </Link>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
