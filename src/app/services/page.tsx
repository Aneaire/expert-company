import { Metadata } from "next"
import Script from "next/script"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCarousel } from "@/components/blog-carousel"
import { getAllServices, getAllServicesSerializable } from "@/lib/services-data"
import { ServicesPageClient } from "./services-page-client"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

// SEO Metadata for Services Page
export const metadata: Metadata = {
  title: "Business Services & Solutions | Expert Solution Outsourcing",
  description: "Transform your business with our proprietary frameworks. Digital marketing, global staffing, web development, SEO, business transformation & e-commerce solutions. 147+ businesses transformed across 19+ countries.",
  keywords: [
    "business services",
    "outsourcing solutions",
    "digital marketing agency",
    "global staffing",
    "web development",
    "SEO services",
    "business transformation",
    "e-commerce solutions",
    "BPO services",
    "process automation",
    "remote staffing",
    "marketing ROI"
  ],
  openGraph: {
    title: "Business Services & Solutions | Expert Solution Outsourcing",
    description: "Transform your business with our proprietary frameworks. 147+ businesses transformed, $220M+ ad spend managed, 3,201 employees deployed across 19+ countries.",
    url: `${baseUrl}/services`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/og-services.jpg`,
        width: 1200,
        height: 630,
        alt: "Expert Solution Outsourcing Services",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Business Services & Solutions | Expert Solution Outsourcing",
    description: "Transform your business with our proprietary frameworks. 147+ businesses transformed across 19+ countries.",
    images: [`${baseUrl}/images/og-services.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/services`,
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

// Process steps data
const processSteps = [
  {
    step: "01",
    title: "Discovery & Analysis",
    description: "We analyze your current operations, identify bottlenecks, and map out opportunities for growth and optimization."
  },
  {
    step: "02", 
    title: "Strategy Development",
    description: "Our experts create a customized roadmap using our proprietary frameworks tailored to your specific business needs."
  },
  {
    step: "03",
    title: "Implementation & Launch",
    description: "We execute the strategy with our skilled teams, ensuring seamless integration and minimal disruption to your operations."
  },
  {
    step: "04",
    title: "Optimization & Scale",
    description: "Continuous monitoring, data-driven adjustments, and scaling strategies to maximize your ROI and long-term success."
  }
]

// Generate JSON-LD structured data
function generateJsonLd() {
  const services = getAllServices()

  // Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Expert Solution Outsourcing',
    url: baseUrl,
    logo: `${baseUrl}/favicon.jpg`,
    description: 'Streamline operations, scale marketing, and accelerate growth with our proprietary frameworks.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@expertsolutionoutsourcingbpo.com',
      contactType: 'customer service',
    },
    areaServed: 'Worldwide',
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: 3201,
    },
  }

  // ItemList Schema for Services (helps with AI SEO)
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Expert Solution Outsourcing Services',
    description: 'Our comprehensive suite of business transformation services',
    numberOfItems: services.length,
    itemListElement: services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: `${service.title} - ${service.framework}`,
        description: service.description,
        url: `${baseUrl}/services/${service.slug}`,
        provider: {
          '@type': 'Organization',
          name: 'Expert Solution Outsourcing',
        },
      },
    })),
  }

  // Breadcrumb Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${baseUrl}/services`,
      },
    ],
  }

  // WebPage Schema
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Business Services & Solutions',
    description: 'Transform your business with our proprietary frameworks. Digital marketing, global staffing, web development, SEO, business transformation & e-commerce solutions.',
    url: `${baseUrl}/services`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'Expert Solution Outsourcing',
      url: baseUrl,
    },
    about: {
      '@type': 'Thing',
      name: 'Business Process Outsourcing Services',
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: services.length,
    },
  }

  // FAQ Schema for main services page
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What services does Expert Solution Outsourcing provide?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We provide six core services: Digital Marketing (GrowthEngine), Global Staffing (TeamBolt), Web Development (LaunchPad), SEO Services (SEO Checkmate), Business Transformation (OPS Architect), and E-commerce Solutions (EcomAscend). Each service uses our proprietary frameworks to deliver measurable results.',
        },
      },
      {
        '@type': 'Question',
        name: 'How many businesses have you transformed?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'We have successfully transformed 147+ businesses across 19+ countries. Our team has managed over $220M in ad spend and deployed 3,201+ employees globally.',
        },
      },
      {
        '@type': 'Question',
        name: 'What makes your frameworks different?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Our proprietary frameworks (GrowthEngine, TeamBolt, LaunchPad, SEO Checkmate, OPS Architect, EcomAscend) are built on years of proven results and continuous optimization. Each framework includes systematic processes, advanced analytics, and dedicated support to ensure success.',
        },
      },
      {
        '@type': 'Question',
        name: 'Do you work with businesses worldwide?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, we serve clients across 19+ countries worldwide. Our global staffing network and remote-first approach enable us to support businesses regardless of their location.',
        },
      },
    ],
  }

  return { organizationSchema, itemListSchema, breadcrumbSchema, webPageSchema, faqSchema }
}

export default function ServicesPage() {
  const services = getAllServicesSerializable()
  const { organizationSchema, itemListSchema, breadcrumbSchema, webPageSchema, faqSchema } = generateJsonLd()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      {/* JSON-LD Structured Data for SEO & AI */}
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="itemlist-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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

      {/* Client-side animated content */}
      <ServicesPageClient services={services} processSteps={processSteps} />

      {/* Blog Carousel */}
      <BlogCarousel 
        limit={4} 
        title="Related Insights" 
        subtitle="Discover how our services are transforming businesses worldwide"
      />

      {/* Footer */}
      <Footer />
    </div>
  )
}
