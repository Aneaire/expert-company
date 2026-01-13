"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calculator, TrendingUp, DollarSign, Clock, Target, CheckCircle, ArrowRight } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"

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
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 sm:px-4 py-2 mb-6 text-xs sm:text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Calculator className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              ROI Calculator
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Calculate Your Potential ROI
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-10 text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Discover your potential return on investment with our expert solutions. 
              Get personalized projections based on your business goals and current metrics.
            </p>
            <motion.div 
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-center p-4 sm:p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  <AnimatedCounter end={470} suffix="%" />
                </div>
                <div className="text-xs sm:text-sm text-gray-400">Average ROI</div>
              </div>
              <div className="text-center p-4 sm:p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  2-4
                </div>
                <div className="text-xs sm:text-sm text-gray-400">Months to ROI</div>
              </div>
              <div className="text-center p-4 sm:p-6 bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  <AnimatedCounter end={147} suffix="+" />
                </div>
                <div className="text-xs sm:text-sm text-gray-400">Success Stories</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Calculator Form */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-900/95">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="text-center mb-10 sm:mb-12 lg:mb-16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Calculate Your Potential ROI
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto">
                Fill in your business details and select services to see your projected returns
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800/30 backdrop-blur-sm border-white/10 shadow-xl mb-8 sm:mb-10 lg:mb-12">
                <CardHeader className="pb-4 sm:pb-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl lg:text-2xl text-white">
                    <Target className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
                    Business Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 sm:space-y-8">
                  <div>
                    <Label htmlFor="businessSize" className="text-sm sm:text-base font-medium mb-2 block text-gray-300">Business Size *</Label>
                    <select
                      id="businessSize"
                      value={businessSize}
                      onChange={(e) => setBusinessSize(e.target.value)}
                      className="w-full p-3 sm:p-4 bg-slate-900/50 border border-white/20 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm sm:text-base text-white"
                    >
                      <option value="">Select your business size</option>
                      {businessSizes.map(size => (
                        <option key={size.value} value={size.value} className="bg-slate-800">{size.label}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <Label htmlFor="currentRevenue" className="text-sm sm:text-base font-medium mb-2 block text-gray-300">Current Monthly Revenue ($) *</Label>
                      <Input
                        id="currentRevenue"
                        type="number"
                        value={currentRevenue}
                        onChange={(e) => setCurrentRevenue(e.target.value)}
                        placeholder="50000"
                        className="text-sm sm:text-base p-3 sm:p-4 bg-slate-900/50 border-white/20 text-white"
                      />
                    </div>
                    <div>
                      <Label htmlFor="marketingBudget" className="text-sm sm:text-base font-medium mb-2 block text-gray-300">Current Marketing Budget ($)</Label>
                      <Input
                        id="marketingBudget"
                        type="number"
                        value={marketingBudget}
                        onChange={(e) => setMarketingBudget(e.target.value)}
                        placeholder="10000"
                        className="text-sm sm:text-base p-3 sm:p-4 bg-slate-900/50 border-white/20 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="teamSize" className="text-sm sm:text-base font-medium mb-2 block text-gray-300">Current Team Size</Label>
                    <Input
                      id="teamSize"
                      type="number"
                      value={teamSize}
                      onChange={(e) => setTeamSize(e.target.value)}
                      placeholder="15"
                      className="text-sm sm:text-base p-3 sm:p-4 bg-slate-900/50 border-white/20 text-white"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="bg-slate-800/30 backdrop-blur-sm border-white/10 shadow-xl mb-8 sm:mb-10 lg:mb-12">
                <CardHeader className="pb-4 sm:pb-6">
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl lg:text-2xl text-white">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-400" />
                    Select Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                    {services.map(service => (
                      <motion.div
                        key={service.id}
                        className={`p-4 sm:p-5 lg:p-6 border-2 rounded-xl cursor-pointer transition-all hover:shadow-md ${
                          selectedServices.includes(service.id)
                            ? 'border-indigo-500 bg-indigo-500/10 shadow-md'
                            : 'border-white/20 hover:border-indigo-400/50 hover:bg-white/5'
                        }`}
                        onClick={() => toggleService(service.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start gap-3 sm:gap-4">
                          <div className="text-2xl sm:text-3xl">{service.icon}</div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white text-sm sm:text-base mb-1">{service.name}</h3>
                            <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3 line-clamp-2">{service.description}</p>
                            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                              <Badge variant="outline" className="text-xs px-2 py-1 border-white/20 text-gray-300">{service.framework}</Badge>
                              <span className="text-indigo-400 font-medium whitespace-nowrap">{service.avgROI} ROI</span>
                              <span className="text-gray-500 whitespace-nowrap">{service.timeToROI}</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              className="text-center mt-8 sm:mt-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Button 
                size="lg" 
                onClick={handleCalculate}
                disabled={!businessSize || !currentRevenue || selectedServices.length === 0}
                className="px-8 sm:px-10 lg:px-12 text-sm sm:text-base lg:text-lg py-3 sm:py-4 bg-gradient-to-r from-indigo-500 to-purple-500 hover:shadow-lg hover:shadow-white/20 text-white rounded-sm transition-all duration-300 group hover:scale-105 active:scale-95"
              >
                <Calculator className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                Calculate My ROI
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      {showResults && results && (
        <section className="py-16 sm:py-20 lg:py-24 bg-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <motion.div 
                className="text-center mb-12 sm:mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                  Your ROI Projection
                </h2>
                <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-2xl mx-auto">
                  Here&apos;s your potential return on investment
                </p>
              </motion.div>

              {/* Summary Cards */}
              <motion.div 
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="text-center bg-slate-800/30 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all hover:scale-105">
                  <CardContent className="p-6 sm:p-8">
                    <DollarSign className="w-8 h-8 sm:w-10 sm:h-10 text-green-400 mx-auto mb-3 sm:mb-4" />
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                      ${results.totalInvestment.toLocaleString()}
                    </div>
                    <div className="text-sm sm:text-base text-gray-400">Total Investment</div>
                  </CardContent>
                </Card>

                <Card className="text-center bg-slate-800/30 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all hover:scale-105">
                  <CardContent className="p-6 sm:p-8">
                    <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-indigo-400 mx-auto mb-3 sm:mb-4" />
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                      ${results.totalReturn.toLocaleString()}
                    </div>
                    <div className="text-sm sm:text-base text-gray-400">Net Return</div>
                  </CardContent>
                </Card>

                <Card className="text-center bg-slate-800/30 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all hover:scale-105">
                  <CardContent className="p-6 sm:p-8">
                    <Clock className="w-8 h-8 sm:w-10 sm:h-10 text-purple-400 mx-auto mb-3 sm:mb-4" />
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                      {results.avgPayback.toFixed(1)} months
                    </div>
                    <div className="text-sm sm:text-base text-gray-400">Avg. Payback Period</div>
                  </CardContent>
                </Card>

                <Card className="text-center bg-slate-800/30 backdrop-blur-sm border-white/10 hover:border-white/20 transition-all hover:scale-105">
                  <CardContent className="p-6 sm:p-8">
                    <Target className="w-8 h-8 sm:w-10 sm:h-10 text-orange-400 mx-auto mb-3 sm:mb-4" />
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                      ${results.projectedAnnualRevenue.toLocaleString()}
                    </div>
                    <div className="text-sm sm:text-base text-gray-400">Projected Annual Revenue</div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Detailed Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card className="bg-slate-800/30 backdrop-blur-sm border-white/10">
                  <CardHeader className="pb-6">
                    <CardTitle className="text-lg sm:text-xl lg:text-2xl text-white">Service Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6 sm:space-y-8">
                      {results.calculations.map((calc) => (
                        <div key={calc.id} className="border-b border-white/10 pb-6 sm:pb-8 last:border-b-0">
                          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                            <div className="flex-1">
                              <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-white flex items-center gap-3 mb-2">
                                <span className="text-2xl sm:text-3xl">{calc.icon}</span>
                                {calc.name}
                              </h3>
                              <p className="text-sm sm:text-base text-gray-400 mb-3">{calc.description}</p>
                              <Badge variant="outline" className="text-xs sm:text-sm px-3 py-1 border-white/20 text-gray-300">{calc.framework}</Badge>
                            </div>
                            <div className="text-right sm:text-left">
                              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-green-400 mb-1">
                                {calc.avgROI} ROI
                              </div>
                              <div className="text-sm sm:text-base text-gray-500">{calc.timeToROI}</div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                            <div className="bg-slate-900/50 rounded-lg p-3 sm:p-4 hover:bg-slate-900 transition-colors border border-white/10">
                              <div className="text-xs sm:text-sm text-gray-400 mb-1">Investment</div>
                              <div className="font-semibold text-white text-sm sm:text-base lg:text-lg">
                                ${calc.investment.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-indigo-500/10 rounded-lg p-3 sm:p-4 hover:bg-indigo-500/20 transition-colors border border-indigo-500/20">
                              <div className="text-xs sm:text-sm text-gray-400 mb-1">Potential Revenue</div>
                              <div className="font-semibold text-indigo-400 text-sm sm:text-base lg:text-lg">
                                ${calc.potentialRevenue.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-green-500/10 rounded-lg p-3 sm:p-4 hover:bg-green-500/20 transition-colors border border-green-500/20">
                              <div className="text-xs sm:text-sm text-gray-400 mb-1">Net Return</div>
                              <div className="font-semibold text-green-400 text-sm sm:text-base lg:text-lg">
                                ${calc.netReturn.toLocaleString()}
                              </div>
                            </div>
                            <div className="bg-purple-500/10 rounded-lg p-3 sm:p-4 hover:bg-purple-500/20 transition-colors border border-purple-500/20">
                              <div className="text-xs sm:text-sm text-gray-400 mb-1">Monthly Return</div>
                              <div className="font-semibold text-purple-400 text-sm sm:text-base lg:text-lg">
                                ${calc.monthlyReturn.toLocaleString()}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* CTA */}
              <motion.div 
                className="text-center mt-12 sm:mt-16"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4 sm:mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                  Ready to Achieve These Results?
                </h3>
                <p className="text-gray-400 mb-8 sm:mb-10 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl">
                  Schedule a free consultation with our experts to discuss how we can help you achieve 
                  these projected returns and transform your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
                  <Button size="lg" className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:shadow-lg hover:shadow-white/20 text-base sm:text-lg lg:text-xl px-8 sm:px-10 lg:px-12 py-3 sm:py-4 rounded-sm transition-all duration-300 group hover:scale-105 active:scale-95" asChild>
                    <a href="/contact">
                      Schedule Free Consultation
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </Button>
                  <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-base sm:text-lg lg:text-xl px-8 sm:px-10 lg:px-12 py-3 sm:py-4 rounded-sm" asChild>
                    <a href="/portfolio">View Success Stories</a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  )
}