"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calculator, TrendingUp, DollarSign, Clock, Target, CheckCircle, ArrowRight } from "lucide-react"
import { AnimatedCounter } from "@/components/animated-counter"
import Link from "next/link"

export default function ROICalculatorPage() {
  const [businessSize, setBusinessSize] = useState("")
  const [currentRevenue, setCurrentRevenue] = useState("")
  const [marketingBudget, setMarketingBudget] = useState("")
  const [teamSize, setTeamSize] = useState("")
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const services = [
    { id: "transformation", name: "Business Transformation", framework: "OPS Architect™", description: "AI agents, LLM workflows, and intelligent automation", avgROI: "350%", timeToROI: "3-4 months" },
    { id: "marketing", name: "Digital Marketing", framework: "GrowthEngine™", description: "Customer acquisition and scaling", avgROI: "470%", timeToROI: "1-2 months" },
    { id: "staffing", name: "Staffing Solutions", framework: "TeamBolt™", description: "Cost-effective talent deployment", avgROI: "280%", timeToROI: "1 month" },
    { id: "web", name: "Web Development", framework: "BuildForge™", description: "Custom platforms and applications", avgROI: "310%", timeToROI: "3-5 months" },
  ]

  const businessSizes = [
    { value: "startup", label: "Startup (1–10 employees)", multiplier: 1.0 },
    { value: "small", label: "Small Business (11–50 employees)", multiplier: 1.2 },
    { value: "medium", label: "Medium Business (51–200 employees)", multiplier: 1.5 },
    { value: "large", label: "Large Business (201+ employees)", multiplier: 2.0 },
  ]

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev =>
      prev.includes(serviceId) ? prev.filter(id => id !== serviceId) : [...prev, serviceId]
    )
  }

  const calculateROI = () => {
    if (!businessSize || !currentRevenue || selectedServices.length === 0) return null
    const sizeMultiplier = businessSizes.find(s => s.value === businessSize)?.multiplier || 1
    const revenue = parseFloat(currentRevenue) || 0
    const budget = parseFloat(marketingBudget) || 0
    const selectedServicesData = services.filter(s => selectedServices.includes(s.id))
    const calculations = selectedServicesData.map(service => {
      const baseROI = parseFloat(service.avgROI) / 100
      const potentialRevenue = revenue * baseROI * sizeMultiplier
      const investment = service.id === 'marketing' ? budget : (revenue * 0.1)
      const netReturn = potentialRevenue - investment
      const paybackMonths = parseInt(service.timeToROI.split('-')[0])
      return { ...service, investment, potentialRevenue, netReturn, paybackMonths, monthlyReturn: netReturn / paybackMonths }
    })
    const totalInvestment = calculations.reduce((sum, calc) => sum + calc.investment, 0)
    const totalReturn = calculations.reduce((sum, calc) => sum + calc.netReturn, 0)
    const avgPayback = calculations.reduce((sum, calc) => sum + calc.paybackMonths, 0) / calculations.length
    return { calculations, totalInvestment, totalReturn, avgPayback, projectedAnnualRevenue: revenue + totalReturn }
  }

  const handleCalculate = () => {
    if (businessSize && currentRevenue && selectedServices.length > 0) setShowResults(true)
  }

  const results = calculateROI()

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-4 h-4 text-brand" />
              <p className="text-sm font-medium text-brand uppercase tracking-widest">ROI Calculator</p>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Calculate your potential ROI
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover your potential return on investment with our expert solutions.
              Get personalized projections based on your business goals and current metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border">
            <div className="bg-surface p-8 lg:p-10">
              <div className="font-display text-4xl font-bold text-brand mb-2 tabular-nums">
                <AnimatedCounter end={470} suffix="%" />
              </div>
              <div className="text-sm text-muted-foreground">Average ROI</div>
            </div>
            <div className="bg-surface p-8 lg:p-10">
              <div className="font-display text-4xl font-bold text-foreground mb-2">2–4</div>
              <div className="text-sm text-muted-foreground">Months to ROI</div>
            </div>
            <div className="bg-surface p-8 lg:p-10">
              <div className="font-display text-4xl font-bold text-brand mb-2 tabular-nums">
                <AnimatedCounter end={147} suffix="+" />
              </div>
              <div className="text-sm text-muted-foreground">Success Stories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Calculator Form */}
      <section className="py-16 sm:py-20 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Calculate your potential ROI
              </h2>
              <p className="text-muted-foreground text-lg">
                Fill in your business details and select services to see your projected returns
              </p>
            </div>

            {/* Business Info */}
            <div className="border border-border bg-background p-8 mb-6">
              <div className="flex items-center gap-3 mb-8">
                <Target className="w-5 h-5 text-brand" />
                <h3 className="font-display text-xl font-bold text-foreground">Business Information</h3>
              </div>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="businessSize" className="text-sm font-medium text-foreground mb-2 block">Business Size *</Label>
                  <select
                    id="businessSize"
                    value={businessSize}
                    onChange={(e) => setBusinessSize(e.target.value)}
                    className="w-full p-3 bg-background border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand text-sm"
                  >
                    <option value="">Select your business size</option>
                    {businessSizes.map(size => (
                      <option key={size.value} value={size.value}>{size.label}</option>
                    ))}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="currentRevenue" className="text-sm font-medium text-foreground mb-2 block">Current Monthly Revenue ($) *</Label>
                    <Input
                      id="currentRevenue"
                      type="number"
                      value={currentRevenue}
                      onChange={(e) => setCurrentRevenue(e.target.value)}
                      placeholder="50000"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
                    />
                  </div>
                  <div>
                    <Label htmlFor="marketingBudget" className="text-sm font-medium text-foreground mb-2 block">Current Marketing Budget ($)</Label>
                    <Input
                      id="marketingBudget"
                      type="number"
                      value={marketingBudget}
                      onChange={(e) => setMarketingBudget(e.target.value)}
                      placeholder="10000"
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="teamSize" className="text-sm font-medium text-foreground mb-2 block">Current Team Size</Label>
                  <Input
                    id="teamSize"
                    type="number"
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    placeholder="15"
                    className="bg-background border-border text-foreground placeholder:text-muted-foreground focus:border-brand focus:ring-brand"
                  />
                </div>
              </div>
            </div>

            {/* Service Selection */}
            <div className="border border-border bg-background p-8 mb-8">
              <div className="flex items-center gap-3 mb-8">
                <CheckCircle className="w-5 h-5 text-brand" />
                <h3 className="font-display text-xl font-bold text-foreground">Select Services</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {services.map(service => (
                  <button
                    key={service.id}
                    className={`p-5 border-2 text-left transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand ${
                      selectedServices.includes(service.id)
                        ? 'border-brand bg-brand/5'
                        : 'border-border hover:border-muted-foreground'
                    }`}
                    onClick={() => toggleService(service.id)}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground text-sm mb-1">{service.name}</h4>
                      <p className="text-xs text-muted-foreground mb-3">{service.description}</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="border border-border text-muted-foreground px-2 py-0.5">{service.framework}</span>
                        <span className="text-brand font-semibold">{service.avgROI} ROI</span>
                        <span className="text-muted-foreground">{service.timeToROI}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="text-left">
              <button
                onClick={handleCalculate}
                disabled={!businessSize || !currentRevenue || selectedServices.length === 0}
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover disabled:opacity-40 disabled:cursor-not-allowed text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]"
              >
                <Calculator className="w-4 h-4" />
                Calculate My ROI
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      {showResults && results && (
        <section className="py-16 sm:py-20 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              >
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-4">Your ROI Projection</h2>
                <p className="text-muted-foreground text-lg">Here's your potential return on investment</p>
              </motion.div>

              {/* Summary Cards */}
              <motion.div
                className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              >
                {[
                  { Icon: DollarSign, label: "Total Investment", value: `$${results.totalInvestment.toLocaleString()}` },
                  { Icon: TrendingUp, label: "Net Return", value: `$${results.totalReturn.toLocaleString()}`, highlight: true },
                  { Icon: Clock, label: "Avg. Payback Period", value: `${results.avgPayback.toFixed(1)} months` },
                  { Icon: Target, label: "Projected Annual Revenue", value: `$${results.projectedAnnualRevenue.toLocaleString()}` },
                ].map(({ Icon, label, value, highlight }, index) => (
                  <div key={index} className="bg-surface p-8">
                    <Icon className={`w-6 h-6 ${highlight ? 'text-brand' : 'text-muted-foreground'} mb-4`} />
                    <div className={`font-display text-2xl font-bold mb-1 ${highlight ? 'text-brand' : 'text-foreground'}`}>{value}</div>
                    <div className="text-sm text-muted-foreground">{label}</div>
                  </div>
                ))}
              </motion.div>

              {/* Breakdown */}
              <motion.div
                className="border border-border bg-background"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              >
                <div className="p-8 border-b border-border">
                  <h3 className="font-display text-xl font-bold text-foreground">Service Breakdown</h3>
                </div>
                <div className="divide-y divide-border">
                  {results.calculations.map((calc) => (
                    <div key={calc.id} className="p-8">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                        <div>
                          <h4 className="font-display text-lg font-bold text-foreground mb-1">{calc.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{calc.description}</p>
                          <span className="text-xs border border-border text-muted-foreground px-3 py-1">{calc.framework}</span>
                        </div>
                        <div className="text-right">
                          <div className="font-display text-2xl font-bold text-brand">{calc.avgROI} ROI</div>
                          <div className="text-sm text-muted-foreground">{calc.timeToROI}</div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border">
                        {[
                          { label: "Investment", value: `$${calc.investment.toLocaleString()}` },
                          { label: "Potential Revenue", value: `$${calc.potentialRevenue.toLocaleString()}`, accent: true },
                          { label: "Net Return", value: `$${calc.netReturn.toLocaleString()}`, accent: true },
                          { label: "Monthly Return", value: `$${calc.monthlyReturn.toLocaleString()}` },
                        ].map(({ label, value, accent }, index) => (
                          <div key={index} className="bg-surface p-4">
                            <div className="text-xs text-muted-foreground mb-1">{label}</div>
                            <div className={`text-sm font-semibold ${accent ? 'text-brand' : 'text-foreground'}`}>{value}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                className="mt-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3, ease: [0.25, 1, 0.5, 1] as [number, number, number, number] }}
              >
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Ready to achieve these results?</h3>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  Schedule a free consultation with our experts to discuss how we can help you achieve
                  these projected returns and transform your business.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/contact">
                    <button className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                      Schedule Free Consultation
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Link>
                  <Link href="/portfolio">
                    <button className="inline-flex items-center gap-2 border border-border text-foreground hover:bg-secondary px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]">
                      View Success Stories
                    </button>
                  </Link>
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
