import { Metadata } from "next"
import Script from "next/script"
import { Header } from "@/components/header"
import { ServiceCards } from "@/components/service-cards"
import { Statistics } from "@/components/statistics"
import { Testimonials } from "@/components/testimonials"
import { PeopleGallery } from "@/components/people-gallery"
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
  "description": "Global business transformation company specializing in process automation, digital marketing, staffing, and software development.",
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
    "Software Development",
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
        "text": "Expert Solution Outsourcing provides comprehensive business transformation services including: Business Process Automation (OPS Architect), Digital Marketing (GrowthEngine), Remote Staffing (TeamBolt), and Software Development (BuildForge)."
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
        "text": "Our clients experience an average ROI of 470%, with specific results varying by service. For example, our digital marketing clients achieve 4.7x ROAS, and our staffing solutions save 70-85% compared to US rates."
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
    <div className="min-h-screen bg-background">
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
        {/* Hero Section */}
        <section className="relative pt-28 sm:pt-32 lg:pt-40 pb-20 sm:pb-28 lg:pb-36 overflow-hidden">
          {/* Video background */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            aria-hidden="true"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay for readability */}
          <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 mb-8">
                <span className="w-2 h-2 bg-brand rounded-full"></span>
                <span className="text-sm text-white/70 font-medium">Trusted by 147+ businesses worldwide</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
                Transform your business with{' '}
                <span className="text-brand">proven frameworks</span>
              </h1>

              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-10">
                Join 147+ businesses across 19+ countries that have revolutionized their operations.
                From process automation saving 1,000+ hours monthly to digital marketing managing
                $220M+ in ad spend, we deliver measurable results.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)] text-base"
                >
                  Get Started Today
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href="/services"
                  className="inline-flex items-center justify-center px-8 py-4 border border-white/25 text-white hover:bg-white/10 font-semibold transition-colors duration-[var(--duration-fast)] text-base"
                >
                  Explore Our Services
                </a>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/60">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                98% Client Satisfaction
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                3,201+ Employees Deployed
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-brand" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                $220M+ Ad Spend Managed
              </div>
            </div>
          </div>
        </section>

        <ServiceCards />
        <PeopleGallery />
        <Statistics />
        <Testimonials />
        <BlogCarousel />
      </main>
      <Footer />
    </div>
  )
}
