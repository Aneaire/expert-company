import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Users, Globe, Clock, Award, Target, Zap } from "lucide-react"
import Link from "next/link"

export default function PortfolioPage() {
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
      id: "web-development-platform",
      title: "Custom Platform Development",
      client: "Healthcare Startup",
      industry: "Healthcare Tech",
      location: "Germany",
      framework: "LaunchPad™",
      image: "/api/placeholder/600/400",
      tags: ["Custom Development", "API Integration", "Cloud Hosting", "Security"],
      challenge: "Needed scalable patient management platform with HIPAA compliance",
      solution: "Custom web application with secure patient data management and telemedicine integration",
      results: {
        patients: "10,000+ patients onboarded",
        performance: "99.9% uptime achieved",
        security: "Zero security incidents",
        scalability: "Handled 500% traffic growth seamlessly"
      },
      timeline: "9 months",
      testimonial: "The platform they built is robust, secure, and user-friendly. Our patients love the experience.",
      services: ["Custom Web Development", "API Integration", "Cloud Hosting", "Security Implementation"]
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Success Stories & Case Studies</h1>
            <p className="text-xl mb-8 text-blue-100">
              Real results from real businesses. Discover how we&apos;ve transformed companies across 
              19+ countries with our proprietary frameworks and expert solutions.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">147+</div>
                <div className="text-sm text-blue-100">Success Stories</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">$220M+</div>
                <div className="text-sm text-blue-100">Client Revenue Impact</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">300+</div>
                <div className="text-sm text-blue-100">Page #1 Rankings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">98%</div>
                <div className="text-sm text-blue-100">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry Expertise</h2>
            <p className="text-xl text-gray-600">
              Proven results across diverse industries
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {industries.map((industry, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{industry.icon}</div>
                  <h3 className="font-semibold text-gray-900">{industry.name}</h3>
                  <p className="text-2xl font-bold text-blue-600">{industry.count}</p>
                  <p className="text-sm text-gray-600">Clients</p>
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

          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <div key={study.id} className={`max-w-6xl mx-auto ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} lg:flex gap-12 items-center`}>
                <div className="lg:w-1/2 mb-8 lg:mb-0">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl transform rotate-2"></div>
                    <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden">
                      <div className="h-64 bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center">
                        <Award className="w-24 h-24 text-blue-600" />
                      </div>
                      <div className="p-6">
                        <Badge className="mb-3 bg-blue-600">{study.framework}</Badge>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{study.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                          <span className="flex items-center gap-1">
                            <Globe className="w-4 h-4" />
                            {study.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {study.client}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {study.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="outline">{tag}</Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:w-1/2">
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">The Challenge</h4>
                      <p className="text-gray-600">{study.challenge}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Solution</h4>
                      <p className="text-gray-600">{study.solution}</p>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-3">Remarkable Results</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {Object.entries(study.results).map(([key, value]) => (
                          <div key={key} className="bg-green-50 rounded-lg p-3">
                            <div className="text-green-800 font-semibold text-sm">{key.replace(/([A-Z])/g, ' $1').trim()}</div>
                            <div className="text-green-600 font-bold">{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {study.timeline}
                      </span>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-4">
                      <p className="text-gray-700 italic">&ldquo;{study.testimonial}&rdquo;</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {study.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="secondary">{service}</Badge>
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
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Framework Performance</h2>
            <p className="text-xl text-gray-600">
              Measurable results from our proprietary frameworks
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Zap className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">OPS Architect™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Time Saved</span>
                    <span className="font-bold text-green-600">1,000+ hours/month</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Efficiency Increase</span>
                    <span className="font-bold text-green-600">65%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Clients Transformed</span>
                    <span className="font-bold text-blue-600">47+</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <TrendingUp className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">EcomAscend™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Revenue Growth</span>
                    <span className="font-bold text-green-600">3,900%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ROAS Achieved</span>
                    <span className="font-bold text-green-600">4.7x</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Brands Transformed</span>
                    <span className="font-bold text-blue-600">120+</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <Target className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-900">GrowthEngine™</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Ad Spend Managed</span>
                    <span className="font-bold text-green-600">$220M+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Lead Growth</span>
                    <span className="font-bold text-green-600">420%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Campaigns Managed</span>
                    <span className="font-bold text-blue-600">2,500+</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join 147+ businesses that have achieved remarkable results with our expert solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100" asChild>
              <Link href="/contact">Start Your Transformation</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" asChild>
              <Link href="/services">Explore Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}