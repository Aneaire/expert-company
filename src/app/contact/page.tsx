"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Target, Zap, TrendingUp, Award, CheckCircle, Mail, Phone, MessageSquare } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: ""
  })

  const [selectedTime, setSelectedTime] = useState("")
  const [selectedDate, setSelectedDate] = useState("")

  const consultationTypes = [
    {
      id: "transformation",
      title: "Business Transformation Call",
      framework: "OPS Architect™",
      duration: "45 minutes",
      description: "Perfect for businesses looking to streamline operations and automate processes",
      idealFor: ["Manufacturing", "Logistics", "Operations", "Process-heavy businesses"],
      outcomes: ["Process mapping", "Automation roadmap", "ROI analysis", "Implementation timeline"]
    },
    {
      id: "marketing",
      title: "Digital Marketing Strategy",
      framework: "GrowthEngine™",
      duration: "60 minutes",
      description: "Comprehensive marketing strategy session for scaling your customer acquisition",
      idealFor: ["E-commerce", "SaaS", "Service businesses", "Startups"],
      outcomes: ["Growth strategy", "Channel recommendations", "Budget planning", "Competitive analysis"]
    },
    {
      id: "ecommerce",
      title: "E-commerce Strategy Call",
      framework: "EcomAscend™",
      duration: "45 minutes",
      description: "Specialized consultation for online stores looking to increase revenue and conversion",
      idealFor: ["Shopify stores", "Amazon sellers", "Multi-channel retailers"],
      outcomes: ["Revenue optimization", "Conversion audit", "Platform strategy", "Marketing funnel"]
    },
    {
      id: "staffing",
      title: "Talent Discovery Call",
      framework: "TeamBolt™",
      duration: "30 minutes",
      description: "Find the perfect remote talent solution for your growing business needs",
      idealFor: ["Agencies", "Tech companies", "Growing businesses", "Startups"],
      outcomes: ["Talent assessment", "Cost analysis", "Team structure", "Onboarding plan"]
    },
    {
      id: "seo",
      title: "Free SEO Audit",
      framework: "SEO Checkmate™",
      duration: "30 minutes",
      description: "Comprehensive SEO analysis to improve your search rankings and organic traffic",
      idealFor: ["Content websites", "E-commerce", "Service businesses", "Local businesses"],
      outcomes: ["SEO audit", "Keyword opportunities", "Technical issues", "Content strategy"]
    },
    {
      id: "web",
      title: "Free Tech Consultation",
      framework: "LaunchPad™",
      duration: "45 minutes",
      description: "Technical consultation for web development, migrations, and digital infrastructure",
      idealFor: ["Startups", "Enterprises", "Digital products", "API integrations"],
      outcomes: ["Tech stack review", "Development roadmap", "Security audit", "Performance analysis"]
    }
  ]

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData, selectedDate, selectedTime)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Schedule Your Free Consultation</h1>
            <p className="text-xl mb-8 text-blue-100">
              Book a personalized strategy session with our experts and discover how our proprietary 
              frameworks can transform your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>Free Strategy Session</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>No Obligation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>Immediate ROI Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Types */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Consultation Type</h2>
            <p className="text-xl text-gray-600">
              Select the consultation that best matches your business needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {consultationTypes.map((consultation) => (
              <Card key={consultation.id} className="shadow-lg hover:shadow-xl transition-all hover:scale-105 cursor-pointer">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className="bg-blue-600">{consultation.framework}</Badge>
                    <span className="text-sm text-gray-500">{consultation.duration}</span>
                  </div>
                  <CardTitle className="text-xl">{consultation.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{consultation.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Ideal For:</h4>
                    <div className="flex flex-wrap gap-1">
                      {consultation.idealFor.map((item, index) => (
                        <Badge key={index} variant="outline" className="text-xs">{item}</Badge>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">You&apos;ll Get:</h4>
                    <ul className="space-y-1">
                      {consultation.outcomes.map((outcome, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={() => setFormData({...formData, service: consultation.id})}
                  >
                    Select This Consultation
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Book Your Session</h2>
              <p className="text-xl text-gray-600">
                Fill in your details and select your preferred time slot
              </p>
            </div>

            <Card className="shadow-xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Acme Corporation"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="service">Consultation Type *</Label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select a consultation type</option>
                      {consultationTypes.map((type) => (
                        <option key={type.id} value={type.id}>
                          {type.title} - {type.framework}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="date">Preferred Date *</Label>
                      <Input
                        id="date"
                        name="date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Preferred Time *</Label>
                      <select
                        id="time"
                        name="time"
                        value={selectedTime}
                        onChange={(e) => setSelectedTime(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">Select a time slot</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Tell us about your project/goals</Label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Describe your current challenges and what you'd like to achieve..."
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Schedule Your Free Consultation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Alternative Contact Methods */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Other Ways to Reach Us</h2>
            <p className="text-xl text-gray-600">
              Prefer to connect directly? We&apos;re here to help
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600 mb-4">Get a response within 24 hours</p>
                <a href="mailto:hello@expertsolutionbpo.com" className="text-blue-600 hover:underline">
                  hello@expertsolutionbpo.com
                </a>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 mb-4">Mon-Fri, 9AM-6PM EST</p>
                <a href="tel:+1234567890" className="text-blue-600 hover:underline">
                  +1 (555) 123-4567
                </a>
              </CardContent>
            </Card>

            <Card className="text-center shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-8">
                <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 mb-4">Instant support during business hours</p>
                <Button variant="outline">Start Chat</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What to Expect</h2>
            <p className="text-xl text-gray-600">
              Your consultation journey with us
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">1. Book Your Slot</h3>
              <p className="text-gray-600">Choose your consultation type and preferred time</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">2. Expert Consultation</h3>
              <p className="text-gray-600">Meet with our specialists for personalized strategy</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">3. Action Plan</h3>
              <p className="text-gray-600">Receive a detailed roadmap tailored to your goals</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">4. Implementation</h3>
              <p className="text-gray-600">Execute the plan with our expert support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}