import { Metadata } from "next"
import { Header } from "@/components/header"
import { ServiceCards } from "@/components/service-cards"
import { Statistics } from "@/components/statistics"
import { Testimonials } from "@/components/testimonials"
import { BlogCarousel } from "@/components/blog-carousel"
import { Footer } from "@/components/footer"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expert-solution.vercel.app'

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
        url: `${baseUrl}/images/og-home.jpg`,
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
    images: [`${baseUrl}/images/og-home.jpg`],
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
      <Header />
      <main>
        <section className="pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent leading-tight">
              Transform Your Business with <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Proprietary Frameworks</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-6">
              Join 147+ businesses across 19+ countries that have revolutionized their operations with our proven systems. From process automation that saves 1,000+ hours monthly to digital marketing managing $220M+ in ad spend, we deliver measurable results that transform your bottom line.
            </p>
            <p className="text-sm sm:text-base text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Our six proprietary frameworks—GrowthEngine™ for digital marketing, TeamBolt™ for global staffing, LaunchPad™ for web development, SEO Checkmate™ for search optimization, OPS Architect™ for business transformation, and EcomAscend™ for e-commerce growth—are built on years of proven results and continuous optimization. With 3,201+ employees deployed and 98% client satisfaction, we're not just service providers—we're strategic partners in your success.
            </p>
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
