import { Metadata } from "next"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expert-solution.vercel.app'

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
        url: `${baseUrl}/images/og-contact.jpg`,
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
    images: [`${baseUrl}/images/og-contact.jpg`],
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
  return <>{children}</>
}
