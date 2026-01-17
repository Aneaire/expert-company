import { Metadata } from "next"
import Script from "next/script"
import { AboutPageContent } from "./about-page-content"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About Us | Expert Solution Outsourcing",
  "description": "Learn about Expert Solution Outsourcing's journey from 2015 to 2024. 147+ businesses transformed across 19+ countries with $220M+ ad spend managed through our proprietary frameworks.",
  "url": `${baseUrl}/about`,
  "mainEntity": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing",
    "foundingDate": "2015",
    "description": "Global business transformation company specializing in process automation, digital marketing, e-commerce solutions, staffing, SEO, and web development.",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "minValue": 3201
    },
    "slogan": "Transform Your Business with Proprietary Frameworks",
    "knowsAbout": [
      "Business Process Outsourcing",
      "Digital Marketing",
      "E-commerce Development",
      "SEO Optimization",
      "Web Development",
      "Remote Staffing",
      "Process Automation"
    ]
  }
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Expert Solution Outsourcing",
  "url": baseUrl,
  "logo": `${baseUrl}/images/white_logo.jpg`,
  "foundingDate": "2015",
  "description": "Global business transformation company that has helped 147+ businesses across 19+ countries achieve remarkable results.",
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "minValue": 3201
  },
  "award": [
    "98% Client Satisfaction Rate",
    "147+ Businesses Transformed",
    "$220M+ Ad Spend Managed"
  ]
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
      "name": "About Us",
      "item": `${baseUrl}/about`
    }
  ]
}

export const metadata: Metadata = {
  title: "About Us | Expert Solution Outsourcing - Global Business Transformation",
  description: "Learn about Expert Solution Outsourcing's journey from 2015 to 2024. 147+ businesses transformed across 19+ countries with $220M+ ad spend managed through our proprietary frameworks.",
  keywords: [
    "about us",
    "company history",
    "expert solution outsourcing",
    "business transformation",
    "global leadership",
    "corporate milestones"
  ],
  openGraph: {
    title: "About Us | Expert Solution Outsourcing - Global Business Transformation",
    description: "Transforming businesses since 2015. 147+ businesses transformed across 19+ countries with our proprietary frameworks.",
    url: `${baseUrl}/about`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/white_logo.jpg`,
        width: 1200,
        height: 630,
        alt: "About Expert Solution Outsourcing",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Expert Solution Outsourcing",
    description: "147+ businesses transformed since 2015. Global leader in business transformation across 19+ countries.",
    images: [`${baseUrl}/images/white_logo.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/about`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function AboutPage() {
  return (
    <>
      <Script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <Script
        id="about-organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="about-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutPageContent />
    </>
  )
}
