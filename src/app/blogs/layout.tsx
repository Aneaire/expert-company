import { Metadata } from "next"
import Script from "next/script"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

const blogListSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Expert Solution Outsourcing Blog",
  "description": "AI-powered business insights covering digital marketing, business transformation, e-commerce growth, SEO strategies, and global staffing.",
  "url": `${baseUrl}/blogs`,
  "publisher": {
    "@type": "Organization",
    "name": "Expert Solution Outsourcing",
    "url": baseUrl,
    "logo": {
      "@type": "ImageObject",
      "url": `${baseUrl}/images/white_logo.jpg`
    }
  },
  "inLanguage": "en-US",
  "about": [
    "Digital Marketing",
    "Business Transformation",
    "E-commerce",
    "SEO Optimization",
    "Remote Staffing",
    "Web Development"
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
      "name": "Blog",
      "item": `${baseUrl}/blogs`
    }
  ]
}

export const metadata: Metadata = {
  title: "Blog | Expert Solution Outsourcing - Business Insights & Growth Strategies",
  description: "Explore AI-powered business insights covering digital marketing, business transformation, e-commerce growth, SEO strategies, and global staffing. Expert strategies for scaling your business.",
  keywords: [
    "blog",
    "business insights",
    "digital marketing tips",
    "SEO strategies",
    "e-commerce growth",
    "business transformation",
    "growth strategies"
  ],
  openGraph: {
    title: "Blog | Expert Solution Outsourcing - Business Insights",
    description: "Discover expert insights on business growth, digital marketing, SEO, and more through our AI-powered content library.",
    url: `${baseUrl}/blogs`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/white_logo.jpg`,
        width: 1200,
        height: 630,
        alt: "Blog - Expert Business Insights",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Expert Solution Outsourcing",
    description: "Expert insights on business growth, digital marketing, SEO, and transformation strategies.",
    images: [`${baseUrl}/images/white_logo.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/blogs`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Script
        id="blog-list-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <Script
        id="blog-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  )
}
