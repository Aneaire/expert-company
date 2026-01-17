import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Script from "next/script"
import { ArrowRight, ArrowLeft, CheckCircle2, ChevronDown } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { BlogCarousel } from "@/components/blog-carousel"
import { AnimatedCounter } from "@/components/animated-counter"
import { getServiceBySlug, getAllServices, getRelatedServices, serviceIconComponents, type ServiceData } from "@/lib/services-data"
import { ServicePageClient } from "./service-page-client"

interface PageProps {
  params: Promise<{ slug: string }>
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

// Generate static params for all service pages
export async function generateStaticParams() {
  const services = getAllServices()
  return services.map((service) => ({
    slug: service.slug,
  }))
}

// Generate SEO metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found',
      description: 'The requested service could not be found.',
    }
  }

  const serviceUrl = `${baseUrl}/services/${slug}`

  return {
    title: `${service.title} - ${service.framework} | Expert Solution Outsourcing`,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: `${service.title} - ${service.framework} | Expert Solution Outsourcing`,
      description: service.metaDescription,
      url: serviceUrl,
      siteName: 'Expert Solution Outsourcing',
      images: [
        {
          url: `${baseUrl}/images/og-${slug}.jpg`,
          width: 1200,
          height: 630,
          alt: `${service.title} - ${service.framework}`,
        }
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} - ${service.framework}`,
      description: service.metaDescription,
      images: [`${baseUrl}/images/og-${slug}.jpg`],
    },
    alternates: {
      canonical: serviceUrl,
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
}

// Generate JSON-LD structured data
function generateJsonLd(service: ServiceData) {
  const serviceUrl = `${baseUrl}/services/${service.slug}`

  // Service Schema
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${service.title} - ${service.framework}`,
    description: service.longDescription,
    provider: {
      '@type': 'Organization',
      name: 'Expert Solution Outsourcing',
      url: baseUrl,
      logo: `${baseUrl}/favicon.jpg`,
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@expertsolutionoutsourcingbpo.com',
        contactType: 'customer service',
      },
    },
    areaServed: {
      '@type': 'Place',
      name: 'Worldwide',
    },
    serviceType: service.title,
    url: serviceUrl,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'USD',
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '147',
      bestRating: '5',
      worstRating: '1',
    },
  }

  // FAQ Schema for AI SEO
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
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
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: serviceUrl,
      },
    ],
  }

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

  // HowTo Schema for the process
  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: `How ${service.framework} Works`,
    description: `Our proven process for ${service.title.toLowerCase()} success.`,
    step: service.process.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
    })),
  }

  return { serviceSchema, faqSchema, breadcrumbSchema, organizationSchema, howToSchema }
}

export default async function ServicePage({ params }: PageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  const relatedServices = getRelatedServices(slug)
  const { serviceSchema, faqSchema, breadcrumbSchema, organizationSchema, howToSchema } = generateJsonLd(service)
  const IconComponent = serviceIconComponents[slug]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      {/* JSON-LD Structured Data for SEO & AI */}
      <Script
        id="service-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className={`absolute top-1/3 left-1/4 w-96 h-96 bg-gradient-to-r ${service.gradient} opacity-10 rounded-full filter blur-3xl`}></div>
          <div className={`absolute bottom-1/3 right-1/4 w-96 h-96 bg-gradient-to-r ${service.gradient} opacity-5 rounded-full filter blur-3xl`}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          {/* Breadcrumb */}
          <nav className="mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li>/</li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">Services</Link>
              </li>
              <li>/</li>
              <li className="text-white font-medium">{service.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
                {service.framework}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                {service.title}
              </h1>

              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                {service.tagline}
              </p>

              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                {service.longDescription}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button
                    className={`relative bg-gradient-to-r ${service.gradient} hover:shadow-lg hover:shadow-white/20 text-white px-8 py-4 text-base font-semibold rounded-sm transition-all duration-300 group hover:scale-105 active:scale-95`}
                  >
                    <span className="flex items-center">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </Button>
                </Link>
                <Link href="/roi-calculator">
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-base font-semibold rounded-sm"
                  >
                    Calculate ROI
                  </Button>
                </Link>
              </div>
            </div>

            {/* Stats Card */}
            <div className="relative">
              <div className={`relative bg-gradient-to-br ${service.gradient} p-[3px] rounded-3xl`}>
                <div className="bg-slate-900 rounded-3xl p-8 sm:p-12">
                  <div className={`w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br ${service.gradient} rounded-3xl flex items-center justify-center text-5xl sm:text-6xl shadow-2xl mb-6`}>
                    {service.icon}
                  </div>
                  <div className="text-center">
                    <div className="text-3xl sm:text-4xl font-bold text-white mb-2">
                      <AnimatedCounter end={service.statValue} suffix={service.statSuffix.replace(String(service.statValue), '')} />
                    </div>
                    <div className="text-gray-400">Proven Results</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-900/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              What's Included
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Our {service.framework} provides comprehensive solutions to drive your success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-colors"
              >
                <div className={`w-10 h-10 bg-gradient-to-r ${service.gradient} rounded-lg flex items-center justify-center mb-4`}>
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Why Choose {service.framework}?
              </h2>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Our proven methodology delivers measurable results that transform your business.
              </p>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className={`w-6 h-6 mt-1 mr-4 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center flex-shrink-0`}>
                      <CheckCircle2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-lg text-gray-300">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10 p-8 sm:p-12">
              <div className={`inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-gradient-to-r ${service.gradient}/20 rounded-full border border-white/20`}>
                <IconComponent className="w-4 h-4 mr-2" />
                {service.framework}
              </div>
              <blockquote className="text-xl text-gray-300 italic mb-6">
                "Expert Solution's {service.title.toLowerCase()} transformed our business. The results exceeded our expectations."
              </blockquote>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                  C
                </div>
                <div className="ml-4">
                  <div className="text-white font-semibold">Satisfied Client</div>
                  <div className="text-gray-400 text-sm">Enterprise Customer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-900 via-slate-800/50 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center px-4 py-2 mb-6 text-sm font-medium text-white bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <span className="w-2 h-2 bg-indigo-400 rounded-full mr-2"></span>
              Our Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              How {service.framework} Works
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              A systematic approach to delivering exceptional results for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {service.process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="mb-6">
                  <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg`}>
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section - Critical for AI SEO */}
      <section className="py-16 sm:py-20 lg:py-24 bg-slate-900" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Get answers to common questions about our {service.title.toLowerCase()} services.
            </p>
          </div>

          <ServicePageClient faqs={service.faqs} gradient={service.gradient} />
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 sm:py-20 lg:py-24 bg-slate-900/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
                Related Services
              </h2>
              <p className="text-lg text-gray-300 max-w-3xl mx-auto">
                Explore other services that complement {service.title.toLowerCase()}.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((related, index) => (
                <Link key={index} href={`/services/${related.slug}`}>
                  <div className="p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 transition-all hover:scale-105 cursor-pointer h-full">
                    <div className={`w-12 h-12 bg-gradient-to-r ${related.gradient} rounded-xl flex items-center justify-center text-2xl mb-4`}>
                      {related.icon}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{related.title}</h3>
                    <p className="text-sm text-indigo-400 mb-3">{related.framework}</p>
                    <p className="text-gray-400 text-sm">{related.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-slate-900 to-indigo-950/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how {service.framework} can help you achieve your goals. Get a free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button
                className={`relative bg-gradient-to-r ${service.gradient} hover:shadow-lg hover:shadow-white/20 text-white px-8 py-4 text-lg font-semibold rounded-sm transition-all duration-300 group hover:scale-105 active:scale-95`}
              >
                <span className="flex items-center">
                  Schedule Consultation
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </Link>
            <Link href="/services">
              <Button
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-sm"
              >
                <ArrowLeft className="mr-2 h-5 w-5" />
                All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Carousel */}
      <BlogCarousel
        limit={4}
        title="Related Insights"
        subtitle={`Discover insights about ${service.title.toLowerCase()} and business growth`}
      />

      <Footer />
    </div>
  )
}
