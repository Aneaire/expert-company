import { Metadata } from "next"
import Script from "next/script"
import { Header } from "@/components/header"
import { ServiceCards } from "@/components/service-cards"
import { Statistics } from "@/components/statistics"
import { Testimonials } from "@/components/testimonials"
import { BlogCarousel } from "@/components/blog-carousel"
import { Footer } from "@/components/footer"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Expert Solution Outsourcing",
  "alternateName": "Expert Solution BPO",
  "url": baseUrl,
  "logo": `${baseUrl}/images/white_logo.jpg`,
  "description": "Global business transformation company specializing in process automation, digital marketing, e-commerce solutions, staffing, SEO, and web development.",
  "foundingDate": "2015",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "minValue": 3201
  },
  "areaServed": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": 0,
      "longitude": 0
    },
    "geoRadius": "40000 km"
  },
  "knowsAbout": [
    "Business Process Outsourcing",
    "Digital Marketing",
    "E-commerce Development",
    "SEO Optimization",
    "Web Development",
    "Remote Staffing",
    "Process Automation"
  ],
  "sameAs": [
    "https://www.linkedin.com/company/expert-solution-outsourcing",
    "https://twitter.com/expertsolution"
  ]
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Expert Solution Outsourcing",
  "url": baseUrl,
  "description": "Transform your business with proprietary frameworks. 147+ businesses transformed across 19+ countries.",
  "publisher": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing"
  },
  "potentialAction": {
    "@type": "SearchAction",
    "target": `${baseUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string"
  }
}

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Home | Expert Solution Outsourcing - Transform Your Business Today",
  "description": "Discover how 147+ businesses transformed their operations with our proprietary frameworks. From process automation to global staffing, we deliver measurable results across 19+ countries.",
  "url": baseUrl,
  "isPartOf": {
    "@type": "WebSite",
    "name": "Expert Solution Outsourcing",
    "url": baseUrl
  },
  "about": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing"
  },
  "mainEntity": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing"
  }
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What services does Expert Solution Outsourcing provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Expert Solution Outsourcing provides comprehensive business transformation services including: Business Process Automation (OPS Architect™), Digital Marketing (GrowthEngine™), E-commerce Development (EcomAscend™), Remote Staffing (TeamBolt™), SEO Optimization (SEO Checkmate™), and Web Development (LaunchPad™)."
      }
    },
    {
      "@type": "Question",
      "name": "How many businesses has Expert Solution transformed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Expert Solution Outsourcing has transformed over 147 businesses across 19+ countries, with $220M+ in managed ad spend and 3,201+ employees deployed globally."
      }
    },
    {
      "@type": "Question",
      "name": "What is the average ROI with Expert Solution's services?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Our clients experience an average ROI of 470%, with specific results varying by service. For example, our e-commerce clients have seen revenue increases from $4,500 to $180,000 monthly, and our SEO clients have achieved 300+ Page #1 rankings."
      }
    },
    {
      "@type": "Question",
      "name": "Does Expert Solution offer free consultations?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, Expert Solution Outsourcing offers free strategy consultations for all prospective clients. You can book a consultation through our contact page to discuss your specific business needs and goals."
      }
    }
  ]
}

export const metadata: Metadata = {
  title: "Home | Expert Solution Outsourcing - Transform Your Business Today",
  description: "Discover how 147+ businesses transformed their operations with our proprietary frameworks. From process automation to global staffing, we deliver measurable results across 19+ countries.",
  keywords: [
    "business transformation",
    "digital marketing",
    "global staffing solutions",
    "process automation",
    "web development services",
    "SEO optimization",
    "e-commerce solutions",
    "BPO services",
    "outsourcing strategies"
  ],
  openGraph: {
    title: "Home | Expert Solution Outsourcing - Transform Your Business Today",
    description: "Join 147+ businesses that have transformed their operations. Proprietary frameworks, $220M+ ad spend managed, 3,201 employees deployed across 19+ countries.",
    url: baseUrl,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/white_logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Expert Solution Outsourcing - Transform Your Business",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home | Expert Solution Outsourcing",
    description: "Join 147+ businesses that have transformed their operations. Proprietary frameworks delivering measurable results.",
    images: [`${baseUrl}/images/white_logo.jpg`],
  },
  alternates: {
    canonical: baseUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="website-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Script
        id="webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Header />
      <main>
        <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-20 sm:pb-28 lg:pb-36 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 via-slate-900/50 to-slate-900 pointer-events-none"></div>
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              <span className="text-sm text-gray-300">Trusted by 147+ businesses worldwide</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent leading-tight">
              Transform Your Business with <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Proprietary Frameworks</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-8">
              Join 147+ businesses across 19+ countries that have revolutionized their operations with our proven systems. From process automation that saves 1,000+ hours monthly to digital marketing managing $220M+ in ad spend, we deliver measurable results that transform your bottom line.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
              <a href="/services" className="px-8 py-4 bg-white/5 border border-white/20 rounded-lg font-semibold text-white hover:bg-white/10 transition-all duration-300">
                Explore Our Services
              </a>
              <a href="/contact" className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg font-semibold text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started Today
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                98% Client Satisfaction
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                3,201+ Employees Deployed
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                $220M+ Ad Spend Managed
              </div>
            </div>
          </div>
        </section>
        <ServiceCards />
        <Statistics />
        <Testimonials />
        <BlogCarousel />
      </main>
      <Footer />
    </div>
  )
}
