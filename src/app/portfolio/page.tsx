import { Metadata } from "next"
import Script from "next/script"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Globe, Clock, Award, Target, Zap } from "lucide-react"
import Link from "next/link"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const collectionPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Success Stories & Portfolio | Expert Solution Outsourcing",
  "description": "Discover 147+ success stories and case studies. Real results from real businesses across 19+ countries.",
  "url": `${baseUrl}/portfolio`,
  "mainEntity": {
    "@type": "ItemList",
    "name": "Featured Case Studies",
    "numberOfItems": 6,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@type": "Article",
          "name": "E-commerce Revenue Revolution",
          "description": "Luxury Fashion Brand transformed from $4,500 to $180,000 monthly revenue using EcomAscend™ framework",
          "about": "E-commerce transformation case study"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@type": "Article",
          "name": "Manufacturing Process Automation",
          "description": "Industrial Equipment Manufacturer saved 1,000+ hours monthly with OPS Architect™",
          "about": "Business process automation case study"
        }
      },
      {
        "@type": "ListItem",
        "position": 3,
        "item": {
          "@type": "Article",
          "name": "SaaS Marketing Scale-Up",
          "description": "B2B Software Company achieved 420% lead generation increase with GrowthEngine™",
          "about": "Digital marketing case study"
        }
      },
      {
        "@type": "ListItem",
        "position": 4,
        "item": {
          "@type": "Article",
          "name": "Global Team Expansion",
          "description": "Digital Marketing Agency expanded from 8 to 33 members with 78% cost savings using TeamBolt™",
          "about": "Remote staffing case study"
        }
      },
      {
        "@type": "ListItem",
        "position": 5,
        "item": {
          "@type": "Article",
          "name": "SEO Market Domination",
          "description": "Financial Services Firm achieved 300+ Page #1 rankings with SEO Checkmate™",
          "about": "SEO optimization case study"
        }
      },
      {
        "@type": "ListItem",
        "position": 6,
        "item": {
          "@type": "Article",
          "name": "Custom Platform Development",
          "description": "Healthcare Startup launched HIPAA-compliant platform with 99.9% uptime using LaunchPad™",
          "about": "Web development case study"
        }
      }
    ]
  }
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": baseUrl
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Portfolio",
      "item": `${baseUrl}/portfolio`
    }
  ]
}

export const metadata: Metadata = {
  title: "Success Stories & Portfolio | Expert Solution Outsourcing",
  description: "Discover 147+ success stories and case studies. Real results: $4.5K to $180K monthly revenue, 1,240% organic traffic growth, and 300+ page #1 rankings across 19+ countries.",
  keywords: [
    "portfolio",
    "case studies",
    "success stories",
    "client results",
    "business transformation examples",
    "ROI results",
    "case study examples"
  ],
  openGraph: {
    title: "Success Stories & Portfolio | Expert Solution Outsourcing",
    description: "Real results from real businesses. See how we've transformed 147+ companies with our proprietary frameworks.",
    url: `${baseUrl}/portfolio`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/white_logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Success Stories & Portfolio",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Success Stories & Portfolio | Expert Solution Outsourcing",
    description: "147+ success stories. Real transformation results from businesses across 19+ countries.",
    images: [`${baseUrl}/images/white_logo.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/portfolio`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function PortfolioPage() {
  const jsonLdScripts = (
    <>
      <Script
        id="collection-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }}
      />
      <Script
        id="portfolio-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )

  const caseStudies = [
    {
      id: "ecommerce-transformation",
      title: "E-commerce Revenue Revolution",
      client: "Luxury Fashion Brand",
      industry: "Retail & E-commerce",
      location: "United Kingdom",
      framework: "EcomAscend™",
      image: "/api/placeholder/600/400",
      tags: ["Shopify", "Google Ads", "CRO", "Email Marketing"],
      challenge: "Struggling with $4,500 monthly revenue and low conversion rates",
      solution: "Complete e-commerce overhaul with premium branding, optimized sales funnel, and targeted ad campaigns",
      results: {
        revenue: "$4,500 → $180,000/month",
        roas: "4.7x Return on Ad Spend",
        conversion: "Conversion rate increased by 340%",
        traffic: "Organic traffic up 280%"
      },
      timeline: "6 months",
      testimonial: "Expert Solution transformed our online presence completely. We went from struggling startup to industry leader in just 6 months.",
      services: ["E-commerce Development", "Digital Marketing", "Conversion Optimization"]
    },
    {
      id: "manufacturing-automation",
      title: "Manufacturing Process Automation",
      client: "Industrial Equipment Manufacturer",
      industry: "Manufacturing",
      location: "Canada",
      framework: "OPS Architect™",
      image: "/api/placeholder/600/400",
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
      services: ["Business Process Automation", "SAP Integration", "Workflow Optimization"]
    },
    {
      id: "saas-marketing-scaling",
      title: "SaaS Marketing Scale-Up",
      client: "B2B Software Company",
      industry: "SaaS/Tech",
      location: "United States",
      framework: "GrowthEngine™",
      image: "/api/placeholder/600/400",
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
      services: ["Digital Marketing", "SEO", "Content Marketing", "PPC Management"]
    },
    {
      id: "staffing-expansion",
      title: "Global Team Expansion",
      client: "Digital Marketing Agency",
      industry: "Marketing Services",
      location: "Australia",
      framework: "TeamBolt™",
      image: "/api/placeholder/600/400",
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
      services: ["Remote Staffing", "Team Training", "Equipment Provision", "HR Management"]
    },
    {
      id: "seo-dominance",
      title: "SEO Market Domination",
      client: "Financial Services Firm",
      industry: "Finance",
      location: "Singapore",
      framework: "SEO Checkmate™",
      image: "/api/placeholder/600/400",
      tags: ["Technical SEO", "Content Strategy", "Link Building", "Local SEO"],
      challenge: "Invisible online with zero organic traffic from search engines",
      solution: "Comprehensive SEO strategy with technical optimization, content creation, and authority building",
      results: {
        rankings: "300+ Page #1 rankings",
        traffic: "Organic traffic increased 1,240%",
        leads: "SEO-generated leads up 890%",
        authority: "Domain authority increased from 12 to 68"
      },
      timeline: "12 months",
      testimonial: "We went from nowhere to dominating our market in search results. The ROI has been phenomenal.",
      services: ["SEO Optimization", "Content Marketing", "Technical SEO", "Link Building"]
    },
    {
      id: "software-development-platform",
      title: "Custom Platform Development",
      client: "Healthcare Startup",
      industry: "Healthcare Tech",
      location: "Germany",
      framework: "BuildForge™",
      image: "/api/placeholder/600/400",
      tags: ["Custom Development", "Mobile App", "API Integration", "Cloud Hosting"],
      challenge: "Needed scalable patient management platform with HIPAA compliance and mobile access",
      solution: "Custom web application and mobile apps (iOS/Android) with secure patient data management and telemedicine integration",
      results: {
        patients: "10,000+ patients onboarded",
        performance: "99.9% uptime achieved",
        security: "Zero security incidents",
        scalability: "Handled 500% traffic growth seamlessly"
      },
      timeline: "9 months",
      testimonial: "The platform and mobile apps they built are robust, secure, and user-friendly. Our patients love the experience.",
      services: ["Web Development", "iOS App Development", "Android App Development", "API Integration"]
    }
  ]

  const industries = [
    { name: "E-commerce", count: 120, icon: "🛒" },
    { name: "SaaS/Tech", count: 85, icon: "💻" },
    { name: "Manufacturing", count: 67, icon: "🏭" },
    { name: "Healthcare", count: 45, icon: "🏥" },
    { name: "Finance", count: 38, icon: "💰" },
    { name: "Education", count: 32, icon: "📚" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
      {jsonLdScripts}
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">Success Stories & Case Studies</h1>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
              Real results from real businesses. Discover how we&apos;ve transformed companies across 
              19+ countries with our proprietary frameworks and expert solutions.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">147+</div>
                <div className="text-xs sm:text-sm text-blue-100">Success Stories</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">$220M+</div>
                <div className="text-xs sm:text-sm text-blue-100">Client Revenue Impact</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">300+</div>
                <div className="text-xs sm:text-sm text-blue-100">Page #1 Rankings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">98%</div>
                <div className="text-xs sm:text-sm text-blue-100">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Industry Expertise</h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Proven results across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {industries.map((industry, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="text-3xl sm:text-4xl mb-3">{industry.icon}</div>
                  <h3 className="font-semibold text-gray-900 text-sm sm:text-base">{industry.name}</h3>
                  <p className="text-xl sm:text-2xl font-bold text-blue-600">{industry.count}</p>
                  <p className="text-xs sm:text-sm text-gray-600">Clients</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Success Stories</h2>
            <p className="text-xl text-gray-600">
              Detailed case studies showcasing our transformation frameworks in action
            </p>
          </div>

          <div className="space-y-12 lg:space-y-16">
            {caseStudies.map((study, index) => (
              <div key={study.id} className={`max-w-6xl mx-auto ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} flex flex-col lg:flex-row gap-8 lg:gap-12 items-center`}>
                <div className="lg:w-1/2 mb-8 lg:mb-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl transform rotate-2"></div>
                    <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
                      <div className="h-48 sm:h-64 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                        <Award className="w-16 h-16 sm:w-24 sm:h-24 text-blue-600" />
                      </div>
                      <div className="p-4 sm:p-6">
                        <Badge className="mb-3 bg-blue-600 text-xs sm:text-sm">{study.framework}</Badge>
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">{study.title}</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-4">
                          <span className="flex items-center gap-1">
                            <Globe className="w-3 h-3 sm:w-4 sm:h-4" />
                            {study.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                            {study.client}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1 sm:gap-2 mb-4">
                          {study.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="outline" className="text-xs">{tag}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="space-y-4 sm:space-y-6">
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">The Challenge</h4>
                      <p className="text-gray-600 text-sm sm:text-base">{study.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">Our Solution</h4>
                      <p className="text-gray-600 text-sm sm:text-base">{study.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">Remarkable Results</h4>
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        {Object.entries(study.results).map(([key, value]) => (
                          <div key={key} className="bg-green-50 rounded-lg p-2 sm:p-3">
                            <div className="text-green-800 font-semibold text-xs sm:text-sm">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                            <div className="text-green-600 font-bold text-xs sm:text-sm">{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs sm:text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                        {study.timeline}
                      </span>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-3 sm:p-4">
                      <p className="text-gray-700 italic text-sm sm:text-base">&ldquo;{study.testimonial}&rdquo;</p>
                    </div>

                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {study.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="secondary" className="text-xs">{service}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Framework Results */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Framework Performance</h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Measurable results from our proprietary frameworks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">OPS Architect™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Avg. Time Saved</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">1,000+ hours/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Efficiency Increase</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Clients Transformed</span>
                    <span className="font-bold text-blue-600 text-sm sm:text-base">47+</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">EcomAscend™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Avg. Revenue Growth</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">3,900%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">ROAS Achieved</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">4.7x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Brands Transformed</span>
                    <span className="font-bold text-blue-600 text-sm sm:text-base">120+</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 sm:p-8">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mr-3" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900">GrowthEngine™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Ad Spend Managed</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">$220M+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Lead Growth</span>
                    <span className="font-bold text-green-600 text-sm sm:text-base">420%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 text-sm sm:text-base">Campaigns Managed</span>
                    <span className="font-bold text-blue-600 text-sm sm:text-base">2,500+</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-blue-100 max-w-2xl mx-auto">
            Join 147+ businesses that have achieved remarkable results with our expert solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-sm sm:text-base px-6 sm:px-8" asChild>
              <Link href="/contact">Start Your Transformation</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-sm sm:text-base px-6 sm:px-8" asChild>
              <Link href="/services">Explore Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}