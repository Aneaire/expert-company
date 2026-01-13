import { Metadata } from "next"
import { AboutPageContent } from "./about-page-content"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expert-solution.vercel.app'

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
        url: `${baseUrl}/images/og-about.jpg`,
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
    images: [`${baseUrl}/images/og-about.jpg`],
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
  return <AboutPageContent />
}
