import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Globe, Users, Target, Award, TrendingUp, Clock, MapPin, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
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
      description: "Launched EcomAscend™ and GrowthEngine™ frameworks during the digital boom",
      achievement: "100+ employees deployed globally"
    },
    {
      year: "2022",
      title: "Innovation Leadership",
      description: "Introduced TeamBolt™ and SEO Checkmate™ frameworks, serving 19+ countries",
      achievement: "$100M+ ad spend managed"
    },
    {
      year: "2024",
      title: "Market Dominance",
      description: "Complete service suite with LaunchPad™ framework, industry-leading results",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">About Expert Solution Outsourcing</h1>
            <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-blue-100 leading-relaxed">
              Transforming businesses globally through innovative frameworks, cutting-edge technology, 
              and exceptional talent deployment across 19+ countries.
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">147+</div>
                <div className="text-xs sm:text-sm text-blue-100">Businesses Transformed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">19+</div>
                <div className="text-xs sm:text-sm text-blue-100">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">3,201</div>
                <div className="text-xs sm:text-sm text-blue-100">Employees Deployed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-bold text-yellow-300">$220M+</div>
                <div className="text-xs sm:text-sm text-blue-100">Ad Spend Managed</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
              <p className="text-lg sm:text-xl text-gray-600">
                From a visionary startup to a global transformation leader
              </p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                Founded in 2015, Expert Solution Outsourcing began with a simple yet powerful mission:
                to help businesses streamline operations and scale globally through strategic outsourcing
                and digital transformation.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                Today, we&apos;re proud to be the trusted partner for 147+ businesses across 19+ countries,
                managing $220M+ in ad spend and deploying 3,201+ skilled professionals. Our proprietary
                frameworks—OPS Architect™, EcomAscend™, GrowthEngine™, TeamBolt™, SEO Checkmate™, and
                LaunchPad™—have become industry standards for business excellence.
              </p>
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                We don&apos;t just provide services; we build lasting partnerships that transform businesses,
                optimize operations, and drive unprecedented growth in the digital age.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Key milestones that shaped our success
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              {/* Timeline line - hidden on mobile, visible on desktop */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-600 to-indigo-600"></div>
              
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center mb-8 lg:mb-12 ${index % 2 === 0 ? 'lg:justify-start' : 'lg:justify-end'} lg:flex-row`}>
                  <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:text-left lg:pl-8'}`}>
                    <Card className="shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Clock className="w-5 h-5 text-blue-600" />
                          <span className="text-xl sm:text-2xl font-bold text-blue-600">{milestone.year}</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                        <p className="text-sm sm:text-base text-gray-600 mb-3">{milestone.description}</p>
                        <div className="flex items-center gap-2 text-xs sm:text-sm text-green-600 font-medium">
                          <Award className="w-4 h-4" />
                          {milestone.achievement}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  {/* Timeline dot - only visible on desktop */}
                  <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Global Presence</h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Serving clients across 19+ countries with localized expertise
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
              <div className="flex items-center justify-center mb-6 sm:mb-8">
                <Globe className="w-12 h-12 sm:w-16 sm:h-16 text-blue-600" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {globalPresence.map((presence, index) => (
                  <div key={index} className="text-center p-3 sm:p-4 rounded-lg hover:bg-blue-50 transition-colors">
                    <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2" />
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{presence.country}</h4>
                    <p className="text-xs sm:text-sm text-blue-600 font-medium">{presence.clients} Clients</p>
                    <p className="text-xs text-gray-600">{presence.specialty}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Showcase */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Talented professionals driving your success
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex items-center mb-4">
                    <Users className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mr-3 sm:mr-4" />
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900">{member.name}</h3>
                      <p className="text-blue-600 font-medium text-sm sm:text-base">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm sm:text-base">{member.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, skillIndex) => (
                      <span key={skillIndex} className="px-2 sm:px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs sm:text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values & Mission */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Values & Mission</h2>
              <p className="text-lg sm:text-xl text-gray-600">
                The principles that guide everything we do
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 sm:p-8">
                  <Target className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Mission-Driven</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Transforming businesses through innovative solutions and exceptional talent deployment
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 sm:p-8">
                  <TrendingUp className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Growth-Focused</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Delivering measurable results and driving sustainable business growth for our clients
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 sm:p-8">
                  <Award className="w-10 h-10 sm:w-12 sm:h-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Excellence-Committed</h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    Maintaining highest standards in service delivery and client satisfaction
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 text-blue-100 max-w-2xl mx-auto">
            Join 147+ businesses that have already transformed their operations with our expert solutions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8 sm:mb-12">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-sm sm:text-base px-6 sm:px-8" asChild>
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-sm sm:text-base px-6 sm:px-8" asChild>
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">hello@expertsolutionbpo.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">Global Support Available</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}