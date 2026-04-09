"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Globe, Users, Target, Award, TrendingUp, Clock, MapPin, Mail, Phone, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCarousel } from "@/components/blog-carousel"
import { AnimatedCounter } from "@/components/animated-counter"

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] } }
}

export function AboutPageContent() {
  const milestones = [
    {
      year: "2015",
      title: "Foundation",
      description: "Expert Solution Outsourcing established with a vision to transform business operations globally",
      achievement: "First 10 clients onboarded"
    },
    {
      year: "2018",
      title: "Global Expansion",
      description: "Expanded operations to 5 countries and launched proprietary OPS Architect™ framework",
      achievement: "50+ businesses transformed"
    },
    {
      year: "2020",
      title: "Digital Transformation",
      description: "Launched GrowthEngine™ framework during the digital boom",
      achievement: "100+ employees deployed globally"
    },
    {
      year: "2022",
      title: "Innovation Leadership",
      description: "Introduced TeamBolt™ framework, serving 19+ countries",
      achievement: "$100M+ ad spend managed"
    },
    {
      year: "2024",
      title: "Market Dominance",
      description: "Complete service suite with BuildForge™ framework, industry-leading results",
      achievement: "147+ businesses transformed, $220M+ ad spend"
    }
  ]

  const teamMembers = [
    {
      name: "Leadership Team",
      role: "Strategic Vision",
      description: "20+ years combined experience in global business transformation and digital innovation",
      expertise: ["Business Strategy", "Global Operations", "Digital Transformation"]
    },
    {
      name: "Development Team",
      role: "Technical Excellence",
      description: "20+ expert developers specializing in modern web technologies and e-commerce solutions",
      expertise: ["Web Development", "E-commerce", "API Integration"]
    },
    {
      name: "Marketing Specialists",
      role: "Growth Architects",
      description: "Certified digital marketing experts managing $220M+ in ad spend across platforms",
      expertise: ["Google Ads", "Meta Marketing", "SEO Strategy"]
    },
    {
      name: "Operations Team",
      role: "Process Engineers",
      description: "Expert process optimizers saving 1,000+ hours monthly for clients worldwide",
      expertise: ["Process Automation", "SAP Integration", "Workflow Design"]
    }
  ]

  const globalPresence = [
    { country: "United States", clients: "45+", specialty: "SaaS & Tech" },
    { country: "United Kingdom", clients: "28+", specialty: "Manufacturing" },
    { country: "Canada", clients: "22+", specialty: "E-commerce" },
    { country: "Australia", clients: "18+", specialty: "Digital Marketing" },
    { country: "Singapore", clients: "15+", specialty: "Finance" },
    { country: "Germany", clients: "12+", specialty: "Automotive" },
    { country: "UAE", clients: "10+", specialty: "Real Estate" },
    { country: "Philippines", clients: "8+", specialty: "BPO Operations" }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">About Us</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Transforming businesses through innovation
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Global business transformation leader with proprietary frameworks delivering measurable results
              across 19+ countries through cutting-edge technology and exceptional talent deployment.
            </p>
          </div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] as [number, number, number, number], delay: 0.2 }}
          >
            {[
              { end: 147, suffix: "+", label: "Businesses Transformed" },
              { end: 19, suffix: "+", label: "Countries Served" },
              { end: 3201, label: "Employees Deployed" },
              { end: 220, prefix: "$", suffix: "M+", label: "Ad Spend Managed" },
            ].map((stat, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <div className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2 tabular-nums">
                  <AnimatedCounter end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 sm:py-28 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Journey</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                From vision to global impact
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                Founded in 2015 with a revolutionary vision: transform businesses through strategic outsourcing
                and digital innovation. What began as a startup with bold ambitions has evolved into a global
                transformation leader serving 19+ countries.
              </p>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-brand mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground">
                  Building lasting partnerships that drive unprecedented growth in the digital age
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-px bg-border">
              {[
                { framework: "OPS Architect™", desc: "Process Automation" },
                { framework: "GrowthEngine™", desc: "Digital Marketing" },
                { framework: "TeamBolt™", desc: "Global Staffing" },
                { framework: "BuildForge™", desc: "Software Development" }
              ].map((item, index) => (
                <div key={index} className="bg-background p-6">
                  <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-1">{item.framework}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Evolution</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Milestones of excellence
            </h2>
          </div>

          <div className="space-y-px bg-border">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className="grid sm:grid-cols-[120px_1fr] lg:grid-cols-[160px_1fr] bg-background"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="p-6 lg:p-8 border-r border-border">
                  <div className="font-display text-2xl font-bold text-brand">{milestone.year}</div>
                </div>
                <div className="p-6 lg:p-8">
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">{milestone.description}</p>
                  <div className="flex items-center gap-2 text-xs text-brand font-medium">
                    <Award className="w-3.5 h-3.5" />
                    {milestone.achievement}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-20 sm:py-28 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Global Reach</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Worldwide impact
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Globe className="w-4 h-4 text-brand" />
              <span>19+ countries & growing</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border">
            {globalPresence.map((presence, index) => (
              <motion.div
                key={index}
                className="bg-background p-6 lg:p-8"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <MapPin className="w-4 h-4 text-brand mb-3" />
                <h4 className="font-semibold text-foreground text-sm mb-1">{presence.country}</h4>
                <p className="text-xs text-brand font-medium mb-1">{presence.clients} Clients</p>
                <p className="text-xs text-muted-foreground">{presence.specialty}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Expert Team</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Talent behind your success
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                className="bg-background p-8 lg:p-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-brand flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-foreground">{member.name}</h3>
                    <p className="text-sm text-brand font-medium">{member.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{member.description}</p>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, skillIndex) => (
                    <span key={skillIndex} className="text-xs border border-border text-muted-foreground px-3 py-1">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Core Principles</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Values that drive excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-border">
            {[
              {
                Icon: Target,
                title: "Mission-Driven",
                description: "Transforming businesses through innovative solutions and exceptional talent deployment"
              },
              {
                Icon: TrendingUp,
                title: "Growth-Focused",
                description: "Delivering measurable results and driving sustainable business growth for our clients"
              },
              {
                Icon: Award,
                title: "Excellence-Committed",
                description: "Maintaining highest standards in service delivery and client satisfaction"
              }
            ].map(({ Icon, title, description }, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <Icon className="w-6 h-6 text-brand mb-6" />
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-6">
              Ready to transform your business?
            </h2>
            <p className="text-lg mb-10 opacity-80 leading-relaxed">
              Join 147+ businesses that have already transformed their operations with our expert solutions and proprietary frameworks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                  Schedule Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
              <Link href="/services">
                <button className="inline-flex items-center gap-2 border border-background/30 hover:border-background/60 text-background px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                  Explore Our Services
                </button>
              </Link>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 mt-10 text-sm opacity-70">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>support@expertsolutionoutsourcingbpo.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>Global Support Available 24/7</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BlogCarousel
        limit={4}
        title="Company Insights & Stories"
        subtitle="Follow our journey and discover the stories behind our business transformations"
      />

      <Footer />
    </div>
  )
}
