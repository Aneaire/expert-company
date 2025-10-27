"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calculator, TrendingUp, DollarSign, Users, Clock, Target, CheckCircle, ArrowRight } from "lucide-react"

export default function ROICalculatorPage() {
  const [businessSize, setBusinessSize] = useState("")
  const [currentRevenue, setCurrentRevenue] = useState("")
  const [marketingBudget, setMarketingBudget] = useState("")
  const [teamSize, setTeamSize] = useState("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const services = [
    {
      id: "transformation",
      name: "Business Transformation",
      framework: "OPS Architect™",
      description: "Process automation and optimization",
      avgROI: "350%",
      timeToROI: "3-4 months",
      icon: "⚙️"
    },
    {
      id: "ecommerce",
      name: "E-commerce Solutions",
      framework: "EcomAscend™",
      description: "Revenue growth and conversion optimization",
      avgROI: "490%",
      timeToROI: "2-3 months",
      icon: "🛒"
    },
    {
      id: "marketing",
      name: "Digital Marketing",
      framework: "GrowthEngine™",
      description: "Customer acquisition and scaling",
      avgROI: "470%",
      timeToROI: "1-2 months",
      icon: "📈"
    },
    {
      id: "staffing",
      name: "Staffing Solutions",
      framework: "TeamBolt™",
      description: "Cost-effective talent deployment",
      avgROI: "280%",
      timeToROI: "1 month",
      icon: "👥"
    },
    {
      id: "seo",
      name: "SEO Services",
      framework: "SEO Checkmate™",
      description: "Organic traffic and rankings",
      avgROI: "520%",
      timeToROI: "4-6 months",
      icon: "🔍"
    },
    {
      id: "web",
      name: "Web Development",
      framework: "LaunchPad™",
      description: "Custom platforms and applications",
      avgROI: "310%",
      timeToROI: "3-5 months",
      icon: "💻"
    }
  ]

  const businessSizes = [
    { value: "startup", label: "Startup (1-10 employees)", multiplier: 1.0 },
    { value: "small", label: "Small Business (11-50 employees)", multiplier: 1.2 },
    { value: "medium", label: "Medium Business (51-200 employees)", multiplier: 1.5 },
    { value: "large", label: "Large Business (201+ employees)", multiplier: 2.0 }
  ]

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    )
  }

  const calculateROI = () => {
    if (!businessSize || !currentRevenue || selectedServices.length === 0) {
      return null
    }

    const sizeMultiplier = businessSizes.find(s => s.value === businessSize)?.multiplier || 1
    const revenue = parseFloat(currentRevenue) || 0
    const budget = parseFloat(marketingBudget) || 0

    const selectedServicesData = services.filter(s => selectedServices.includes(s.id))
    
    const calculations = selectedServicesData.map(service => {
      const baseROI = parseFloat(service.avgROI) / 100
      const potentialRevenue = revenue * baseROI * sizeMultiplier
      const investment = service.id === 'marketing' ? budget : (revenue * 0.1) // 10% of revenue for other services
      const netReturn = potentialRevenue - investment
      const paybackMonths = parseInt(service.timeToROI.split('-')[0])

      return {
        ...service,
        investment,
        potentialRevenue,
        netReturn,
        paybackMonths,
        monthlyReturn: netReturn / paybackMonths
      }
    })

    const totalInvestment = calculations.reduce((sum, calc) => sum + calc.investment, 0)
    const totalReturn = calculations.reduce((sum, calc) => sum + calc.netReturn, 0)
    const avgPayback = calculations.reduce((sum, calc) => sum + calc.paybackMonths, 0) / calculations.length

    return {
      calculations,
      totalInvestment,
      totalReturn,
      avgPayback,
      projectedAnnualRevenue: revenue + totalReturn
    }
  }

  const handleCalculate = () => {
    if (businessSize && currentRevenue && selectedServices.length > 0) {
      setShowResults(true)
    }
  }

  const results = calculateROI()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center mb-6">
              <Calculator className="w-12 h-12 mr-4" />
              <h1 className="text-5xl font-bold">ROI Calculator</h1>
            </div>
            <p className="text-xl mb-8 text-blue-100">
              Discover your potential return on investment with our expert solutions. 
              Get personalized projections based on your business goals and current metrics.
            </p>
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">470%</div>
                <div className="text-sm text-blue-100">Average ROI</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">2-4</div>
                <div className="text-sm text-blue-100">Months to ROI</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-300">147+</div>
                <div className="text-sm text-blue-100">Success Stories</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Calculate Your Potential ROI</h2>
              <p className="text-xl text-gray-600">
                Fill in your business details and select services to see your projected returns
              </p>
            </div>

            <Card className="shadow-xl mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-blue-600" />
                  Business Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="businessSize">Business Size *</Label>
                  <select
                    id="businessSize"
                    value={businessSize}
                    onChange={(e) => setBusinessSize(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Select your business size</option>
                    {businessSizes.map(size => (
                      <option key={size.value} value={size.value}>{size.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="currentRevenue">Current Monthly Revenue ($) *</Label>
                    <Input
                      id="currentRevenue"
                      type="number"
                      value={currentRevenue}
                      onChange={(e) => setCurrentRevenue(e.target.value)}
                      placeholder="50000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="marketingBudget">Current Marketing Budget ($)</Label>
                    <Input
                      id="marketingBudget"
                      type="number"
                      value={marketingBudget}
                      onChange={(e) => setMarketingBudget(e.target.value)}
                      placeholder="10000"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="teamSize">Current Team Size</Label>
                  <Input
                    id="teamSize"
                    type="number"
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    placeholder="15"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-xl mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                  Select Services
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {services.map(service => (
                    <div
                      key={service.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        selectedServices.includes(service.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => toggleService(service.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className="text-2xl">{service.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{service.name}</h3>
                          <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                          <div className="flex items-center gap-4 text-xs">
                            <Badge variant="outline">{service.framework}</Badge>
                            <span className="text-green-600 font-medium">{service.avgROI} ROI</span>
                            <span className="text-gray-500">{service.timeToROI}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Button 
                size="lg" 
                onClick={handleCalculate}
                disabled={!businessSize || !currentRevenue || selectedServices.length === 0}
                className="px-8"
              >
                <Calculator className="w-5 h-5 mr-2" />
                Calculate My ROI
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && results && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">Your ROI Projection</h2>
                <p className="text-xl text-gray-600">
                  Here&apos;s your potential return on investment
                </p>
              </div>

              {/* Summary Cards */}
              <div className="grid md:grid-cols-4 gap-6 mb-12">
                <Card className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">
                      ${results.totalInvestment.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Total Investment</div>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">
                      ${results.totalReturn.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Net Return</div>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">
                      {results.avgPayback.toFixed(1)} months
                    </div>
                    <div className="text-sm text-gray-600">Avg. Payback Period</div>
                  </CardContent>
                </Card>

                <Card className="text-center shadow-lg">
                  <CardContent className="p-6">
                    <Target className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-gray-900">
                      ${results.projectedAnnualRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-600">Projected Annual Revenue</div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Breakdown */}
              <Card className="shadow-xl">
                <CardHeader>
                  <CardTitle>Service Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {results.calculations.map((calc, index) => (
                      <div key={calc.id} className="border-b pb-6 last:border-b-0">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                              <span className="text-2xl">{calc.icon}</span>
                              {calc.name}
                            </h3>
                            <p className="text-sm text-gray-600">{calc.description}</p>
                            <Badge variant="outline" className="mt-2">{calc.framework}</Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">
                              {calc.avgROI} ROI
                            </div>
                            <div className="text-sm text-gray-500">{calc.timeToROI}</div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-4 gap-4">
                          <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-sm text-gray-600">Investment</div>
                            <div className="font-semibold text-gray-900">
                              ${calc.investment.toLocaleString()}
                            </div>
                          </div>
                          <div className="bg-blue-50 rounded-lg p-3">
                            <div className="text-sm text-gray-600">Potential Revenue</div>
                            <div className="font-semibold text-blue-600">
                              ${calc.potentialRevenue.toLocaleString()}
                            </div>
                          </div>
                          <div className="bg-green-50 rounded-lg p-3">
                            <div className="text-sm text-gray-600">Net Return</div>
                            <div className="font-semibold text-green-600">
                              ${calc.netReturn.toLocaleString()}
                            </div>
                          </div>
                          <div className="bg-purple-50 rounded-lg p-3">
                            <div className="text-sm text-gray-600">Monthly Return</div>
                            <div className="font-semibold text-purple-600">
                              ${calc.monthlyReturn.toLocaleString()}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              <div className="text-center mt-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to Achieve These Results?
                </h3>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                  Schedule a free consultation with our experts to discuss how we can help you achieve 
                  these projected returns and transform your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700" asChild>
                    <a href="/contact">
                      Schedule Free Consultation
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="/portfolio">View Success Stories</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}