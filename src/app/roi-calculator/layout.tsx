import { Metadata } from "next"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expert-solution.vercel.app'

export const metadata: Metadata = {
  title: "ROI Calculator | Calculate Your Potential Returns | Expert Solution Outsourcing",
  description: "Calculate your potential ROI with our expert solutions. See projected returns for business transformation, e-commerce, digital marketing, staffing, SEO, and web development. Average ROI: 470%.",
  keywords: [
    "ROI calculator",
    "return on investment",
    "business ROI",
    "calculate ROI",
    "profit calculator",
    "investment returns",
    "ROI projection"
  ],
  openGraph: {
    title: "ROI Calculator | Calculate Your Potential Returns",
    description: "Discover your potential ROI with our expert solutions. 470% average ROI across 147+ businesses transformed.",
    url: `${baseUrl}/roi-calculator`,
    siteName: "Expert Solution Outsourcing",
    images: [
      {
        url: `${baseUrl}/images/og-roi-calculator.jpg`,
        width: 1200,
        height: 630,
        alt: "ROI Calculator - Calculate Returns",
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ROI Calculator | Calculate Your Potential Returns",
    description: "470% average ROI. Calculate your potential returns with our expert solutions.",
    images: [`${baseUrl}/images/roi-roi-calculator.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/roi-calculator`,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function ROICalculatorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
