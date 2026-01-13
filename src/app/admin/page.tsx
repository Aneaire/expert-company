'use client'

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageSquare, FileText, LayoutDashboard, Shield, Settings, Users, Zap, CalendarCheck } from "lucide-react"
import Link from "next/link"

const adminPages = [
  {
    title: "Admin Dashboard",
    description: "Overview of all admin tools and pages",
    icon: LayoutDashboard,
    href: "/admin",
    color: "from-indigo-500 to-purple-500",
    status: "active"
  },
  {
    title: "Live Chat Management",
    description: "Monitor and respond to customer chat messages",
    icon: MessageSquare,
    href: "/admin/chat",
    color: "from-purple-500 to-pink-500",
    status: "active"
  },
  {
    title: "Blog Generator",
    description: "AI-powered blog content generation and management",
    icon: FileText,
    href: "/admin/generate-blogs",
    color: "from-emerald-500 to-teal-500",
    status: "active"
  },
  {
    title: "Consultation Manager",
    description: "Manage consultation bookings and schedule meetings",
    icon: CalendarCheck,
    href: "/admin/consultations",
    color: "from-amber-500 to-orange-500",
    status: "active"
  },
  {
    title: "Site Configuration",
    description: "Manage site settings and widget configurations",
    icon: Settings,
    href: "/admin/configuration",
    color: "from-cyan-500 to-blue-500",
    status: "active"
  },
  {
    title: "User Management",
    description: "Manage user accounts and permissions (Coming Soon)",
    icon: Users,
    href: "#",
    color: "from-gray-500 to-gray-600",
    status: "coming-soon"
  },
  {
    title: "Analytics Dashboard",
    description: "View site analytics and performance metrics (Coming Soon)",
    icon: Zap,
    href: "#",
    color: "from-orange-500 to-red-500",
    status: "coming-soon"
  }
]

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-400 text-lg">
              Manage your site, monitor chats, and generate content
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {adminPages.map((page, index) => {
              const Icon = page.icon
              const isActive = page.status === "active"
              
              return (
                <motion.div
                  key={page.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link href={page.href} className="block h-full">
                    <div className={`relative bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 p-6 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] ${!isActive ? 'opacity-60' : ''}`}>
                      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${page.color} flex items-center justify-center mb-4 shadow-lg`}>
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      
                      <div className="mb-3">
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {page.title}
                        </h3>
                        <p className="text-sm text-gray-400 leading-relaxed">
                          {page.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        {isActive ? (
                          <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full border border-emerald-400/20">
                            Available
                          </span>
                        ) : (
                          <span className="text-xs font-medium text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded-full border border-yellow-400/20">
                            Coming Soon
                          </span>
                        )}
                        {isActive && (
                          <ArrowRight className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 p-6 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Security Notice
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  All admin pages require authentication. Ensure you are logged in and have appropriate permissions before accessing these tools.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
