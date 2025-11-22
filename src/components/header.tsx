'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, User } from 'lucide-react'
import { useUser, UserButton } from '@clerk/nextjs'

export function Header() {
  const { user, isLoaded } = useUser()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navItems = ['Home', 'Services', 'About', 'Contact']

  return (
    <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <motion.div
            className="flex items-center"
          >
            <Link href="/" className="flex items-center">
              <Image 
                src="/white_logo.png" 
                alt="DigitalStudio" 
                width={128}
                height={40}
                className="w-30 sm:w-32 md:w-40 h-auto"
              />
            </Link>
          </motion.div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-4 lg:space-x-8">
            {navItems.map((item, index) => (
              <motion.div
                key={item}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <Link 
                  href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} 
                  className="text-white/80 hover:text-white transition-colors font-medium relative group text-sm lg:text-base"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-400 group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Desktop Auth/User Button */}
          <div className="hidden md:flex items-center gap-4">
            {isLoaded && (
              user ? (
                <UserButton
                  appearance={{
                    elements: {
                      avatarBox: 'w-10 h-10',
                      userButtonPopoverCard: 'bg-slate-900 border-slate-700',
                      userButtonPopoverText: 'text-white',
                      userButtonPopoverActionButton: 'text-white hover:bg-slate-800',
                      userButtonPopoverActionButtonText: 'text-white',
                      userButtonPopoverFooter: 'border-slate-700'
                    }
                  }}
                />
              ) : (
                <motion.button
                  onClick={() => window.location.href = '/auth'}
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-3 lg:px-6 py-2 lg:py-3 rounded-xl hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 font-medium shadow-lg hover:shadow-purple-500/25 text-xs lg:text-base flex items-center gap-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="w-4 h-4" />
                  Sign In
                </motion.button>
              )
            )}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden text-white p-2"
            onClick={toggleMenu}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 sm:px-6 lg:px-8 py-6">
              <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: navItems.indexOf(item) * 0.1 }}
                  >
                    <Link 
                      href={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`}
                      className="text-white/80 hover:text-white transition-colors font-medium text-lg block py-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                {isLoaded && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.4 }}
                    className="pt-4 border-t border-white/10 mt-4"
                  >
                    {user ? (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <UserButton
                            appearance={{
                              elements: {
                                avatarBox: 'w-8 h-8',
                                userButtonPopoverCard: 'bg-slate-900 border-slate-700',
                                userButtonPopoverText: 'text-white',
                                userButtonPopoverActionButton: 'text-white hover:bg-slate-800',
                                userButtonPopoverActionButtonText: 'text-white',
                                userButtonPopoverFooter: 'border-slate-700'
                              }
                            }}
                          />
                          <span className="text-white text-sm">{user.firstName || 'User'}</span>
                        </div>
                      </div>
                    ) : (
                      <motion.button
                        onClick={() => {
                          setIsMenuOpen(false)
                          window.location.href = '/auth'
                        }}
                        className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-6 py-3 rounded-xl hover:from-purple-700 hover:to-cyan-700 transition-all duration-300 font-medium shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <User className="w-4 h-4" />
                        Sign In
                      </motion.button>
                    )}
                  </motion.div>
                )}
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}