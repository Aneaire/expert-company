import { Metadata } from "next"
import Script from "next/script"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Us | Expert Solution Outsourcing",
  "description": "Schedule a free consultation with our experts. 6 consultation types available: Business Transformation, Digital Marketing, E-commerce, Staffing, SEO Audit, and Tech Consultation.",
  "url": `${baseUrl}/contact`,
  "mainEntity": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing",
    "url": baseUrl,
    "logo": `${baseUrl}/images/white_logo.jpg`,
    "email": "support@expertsolutionoutsourcingbpo.com",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "contactType": "sales",
        "availableLanguage": ["English"],
        "areaServed": "Worldwide"
      },
      {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "email": "support@expertsolutionoutsourcingbpo.com",
        "availableLanguage": ["English"]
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
      "name": "Contact",
      "item": `${baseUrl}/contact`
    }
  ]
}

const serviceOfferSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Free Business Consultation",
  "description": "Free strategy session with our experts to discuss business transformation, digital marketing, e-commerce, staffing, SEO, and web development needs.",
  "provider": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing"
  },
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD",
    "description": "Free consultation - no obligation"
  },
  "serviceType": [
    "Business Transformation Consultation",
    "Digital Marketing Strategy",
    "E-commerce Strategy",
    "Talent Discovery",
    "SEO Audit",
    "Tech Consultation"
  ]
}

export const metadata: Metadata = {
  title: "Contact Us | Free Consultation | Expert Solution Outsourcing",
  description: "Schedule a free consultation with our experts. 6 consultation types: Business Transformation, Digital Marketing, E-commerce, Staffing, SEO Audit, and Tech Consultation. No obligation.",
  keywords: [
    "contact",
    "free consultation",
    "business consultation",
    "schedule consultation",
    "expert advice",
    "strategy session"
  ],
  openGraph: {
    title: "Contact Us | Free Consultation | Expert Solution Outsourcing",
    description: "Book your free strategy session with our experts. Transform your business with our proven frameworks.",
    url: `${baseUrl}/contact`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/white_logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Contact Us - Free Consultation",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Free Consultation",
    description: "Book a free consultation with our expert team. Transform your business today.",
    images: [`${baseUrl}/images/white_logo.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/contact`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Script
        id="contact-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <Script
        id="contact-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="service-offer-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceOfferSchema) }}
      />
      {children}
    </>
  )
}
