import { Metadata } from "next"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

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
        url: `${baseUrl}/images/og-blogs.jpg`,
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
    images: [`${baseUrl}/images/og-blogs.jpg`],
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
  return <>{children}</>
}
