import { Metadata } from "next"
import Script from "next/script"
import { Badge } from "@/components/ui/badge"
import { Globe, Users, Clock, Award, Target, Zap } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Success Stories & Portfolio | Expert Solution Outsourcing",
  "description": "Discover 147+ success stories and case studies. Real results from real businesses across 19+ countries.",
  "url": `${baseUrl}/portfolio`,
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
    { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": `${baseUrl}/portfolio` }
  ]
}

export const metadata: Metadata = {
  title: "Success Stories & Portfolio | Expert Solution Outsourcing",
  description: "Discover 147+ success stories and case studies. Real results from real businesses across 19+ countries.",
  openGraph: {
    title: "Success Stories & Portfolio | Expert Solution Outsourcing",
    description: "Real results from real businesses. See how we've transformed 147+ companies with our proprietary frameworks.",
    url: `${baseUrl}/portfolio`,
    siteName: "Expert Solution Outsourcing",
    images: [{ url: `${baseUrl}/images/white_logo.jpg`, width: 1200, height: 630, alt: "Success Stories & Portfolio" }],
    locale: "en_US",
    type: "website",
  },
  alternates: { canonical: `${baseUrl}/portfolio` },
  robots: { index: true, follow: true },
}

export default function PortfolioPage() {
  const caseStudies = [
    {
      id: "manufacturing-automation",
      title: "Manufacturing Process Automation",
      client: "Industrial Equipment Manufacturer",
      industry: "Manufacturing",
      location: "Canada",
      framework: "OPS Architect™",
      tags: ["Process Automation", "SAP Integration", "Zapier", "Workflow Design"],
      challenge: "Manual processes causing 40+ hours weekly in administrative overhead",
      solution: "Implemented comprehensive automation framework integrating SAP, inventory management, and customer service",
      results: {
        timeSaved: "1,000+ hours saved monthly",
        efficiency: "Operational efficiency up 65%",
        costs: "Administrative costs reduced by 45%",
        accuracy: "Order processing accuracy 99.8%"
      },
      timeline: "4 months",
      testimonial: "The automation solutions have revolutionized our operations. We're now focusing on growth instead of paperwork.",
    },
    {
      id: "saas-marketing-scaling",
      title: "SaaS Marketing Scale-Up",
      client: "B2B Software Company",
      industry: "SaaS/Tech",
      location: "United States",
      framework: "GrowthEngine™",
      tags: ["Google Ads", "LinkedIn Marketing", "Content Strategy", "Funnel Building"],
      challenge: "High customer acquisition costs and inconsistent lead flow",
      solution: "Multi-channel marketing strategy with optimized ad campaigns and content marketing funnel",
      results: {
        leads: "Lead generation increased 420%",
        cac: "Customer acquisition cost reduced by 60%",
        mrr: "Monthly recurring revenue grew 280%",
        ranking: "50+ keywords on Page 1 of Google"
      },
      timeline: "8 months",
      testimonial: "Our marketing ROI has never been better. The team's expertise in B2B SaaS marketing is unmatched.",
    },
    {
      id: "staffing-expansion",
      title: "Global Team Expansion",
      client: "Digital Marketing Agency",
      industry: "Marketing Services",
      location: "Australia",
      framework: "TeamBolt™",
      tags: ["Remote Staffing", "Training", "Equipment Provision", "Team Management"],
      challenge: "Rapid growth needed skilled talent without increasing overhead by 300%",
      solution: "Strategic staffing solution with 25+ remote professionals across multiple time zones",
      results: {
        team: "Team expanded from 8 to 33 members",
        savings: "Cost savings of 78% vs local hiring",
        productivity: "Team productivity increased by 45%",
        satisfaction: "Client satisfaction rate 98%"
      },
      timeline: "3 months",
      testimonial: "TeamBolt™ allowed us to scale rapidly while maintaining quality. Our clients are thrilled with the results.",
    },
    {
      id: "software-development-platform",
      title: "Custom Platform Development",
      client: "Healthcare Startup",
      industry: "Healthcare Tech",
      location: "Germany",
      framework: "BuildForge™",
      tags: ["Custom Development", "Mobile App", "API Integration", "Cloud Hosting"],
      challenge: "Needed scalable patient management platform with HIPAA compliance and mobile access",
      solution: "Custom web application and mobile apps (iOS/Android) with secure patient data management",
      results: {
        patients: "10,000+ patients onboarded",
        performance: "99.9% uptime achieved",
        security: "Zero security incidents",
        scalability: "Handled 500% traffic growth seamlessly"
      },
      timeline: "9 months",
      testimonial: "The platform they built is robust, secure, and user-friendly. Our patients love the experience.",
    }
  ]

  const industries = [
    { name: "SaaS/Tech", count: 85 },
    { name: "Manufacturing", count: 67 },
    { name: "Healthcare", count: 45 },
    { name: "Finance", count: 38 },
    { name: "Education", count: 32 },
    { name: "E-commerce", count: 28 },
  ]

  const frameworkResults = [
    {
      Icon: Zap,
      name: "OPS Architect™",
      stats: [
        { label: "Avg. Time Saved", value: "1,000+ hrs/mo" },
        { label: "Efficiency Increase", value: "65%" },
        { label: "Clients Transformed", value: "47+" },
      ]
    },
    {
      Icon: Target,
      name: "GrowthEngine™",
      stats: [
        { label: "Ad Spend Managed", value: "$220M+" },
        { label: "Lead Growth", value: "420%" },
        { label: "Campaigns Managed", value: "2,500+" },
      ]
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Script id="collection-page-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <Script id="portfolio-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Portfolio</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Success stories & case studies
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Real results from real businesses. Discover how we've transformed companies across
              19+ countries with our proprietary frameworks and expert solutions.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {[
              { value: "147+", label: "Success Stories" },
              { value: "$220M+", label: "Client Revenue Impact" },
              { value: "300+", label: "Page #1 Rankings" },
              { value: "98%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div key={index} className="bg-surface p-8 lg:p-10">
                <div className="font-display text-3xl sm:text-4xl font-bold text-brand mb-2 tabular-nums">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-20 sm:py-28 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Industries</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Industry expertise
            </h2>
            <p className="text-muted-foreground text-lg mt-4">Proven results across diverse industries</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-border">
            {industries.map((industry, index) => (
              <div key={index} className="bg-background p-6 text-center">
                <div className="font-display text-2xl font-bold text-brand mb-1 tabular-nums">{industry.count}</div>
                <div className="text-sm font-medium text-foreground mb-0.5">{industry.name}</div>
                <div className="text-xs text-muted-foreground">Clients</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 sm:py-28 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Case Studies</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Featured success stories
            </h2>
            <p className="text-muted-foreground text-lg mt-4">
              Detailed case studies showcasing our transformation frameworks in action
            </p>
          </div>

          <div className="space-y-px bg-border">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="bg-background">
                <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                  {/* Visual panel */}
                  <div className="p-10 lg:p-12 bg-surface border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-brand uppercase tracking-widest">{study.framework}</span>
                      <h3 className="font-display text-2xl font-bold text-foreground mt-3 mb-4">{study.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-6">
                        <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5" />{study.location}</span>
                        <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5" />{study.client}</span>
                        <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{study.timeline}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {study.tags.map((tag) => (
                          <span key={tag} className="text-xs border border-border text-muted-foreground px-3 py-1">{tag}</span>
                        ))}
                      </div>
                    </div>

                    {/* Results grid */}
                    <div className="grid grid-cols-2 gap-px bg-border mt-8">
                      {Object.entries(study.results).map(([key, value]) => (
                        <div key={key} className="bg-background p-4">
                          <div className="text-xs text-muted-foreground mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                          <div className="text-sm font-semibold text-brand">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Content panel */}
                  <div className="p-10 lg:p-12">
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2">The Challenge</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{study.challenge}</p>
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-foreground uppercase tracking-widest mb-2">Our Solution</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{study.solution}</p>
                      </div>
                      <div className="border-l-2 border-brand pl-4 py-1">
                        <p className="text-foreground text-sm italic leading-relaxed">&ldquo;{study.testimonial}&rdquo;</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Results */}
      <section className="py-20 sm:py-28 bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Performance</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Framework performance
            </h2>
            <p className="text-muted-foreground text-lg mt-4">Measurable results from our proprietary frameworks</p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-border">
            {frameworkResults.map(({ Icon, name, stats }, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <Icon className="w-5 h-5 text-brand" />
                  <h3 className="font-display text-xl font-bold text-foreground">{name}</h3>
                </div>
                <div className="space-y-4">
                  {stats.map((stat, si) => (
                    <div key={si} className="flex justify-between items-center border-b border-border pb-4 last:border-b-0 last:pb-0">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className="text-sm font-semibold text-brand">{stat.value}</span>
                    </div>
                  ))}
                </div>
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
              Ready to be our next success story?
            </h2>
            <p className="text-lg mb-10 opacity-80 leading-relaxed">
              Join 147+ businesses that have achieved remarkable results with our expert solutions
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact">
                <button className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-white px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                  Start Your Transformation
                </button>
              </Link>
              <Link href="/services">
                <button className="inline-flex items-center gap-2 border border-background/30 hover:border-background/60 text-background px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                  Explore Solutions
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
