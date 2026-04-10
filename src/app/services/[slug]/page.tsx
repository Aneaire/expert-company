import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Script from "next/script"
import { ArrowRight, ArrowLeft } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BlogCarousel } from "@/components/blog-carousel"
import { AnimatedCounter } from "@/components/animated-counter"
import { TypingText } from "@/components/typing-text"
import { getServiceBySlug, getAllServices, getRelatedServices, type ServiceData } from "@/lib/services-data"
import { ServicePageClient } from "./service-page-client"

interface PageProps {
  params: Promise<{ slug: string }>
}

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'

export async function generateStaticParams() {
  const services = getAllServices()
  return services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return { title: 'Service Not Found', description: 'The requested service could not be found.' }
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
      images: [{ url: `${baseUrl}/images/og-${slug}.jpg`, width: 1200, height: 630, alt: `${service.title} - ${service.framework}` }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} - ${service.framework}`,
      description: service.metaDescription,
      images: [`${baseUrl}/images/og-${slug}.jpg`],
    },
    alternates: { canonical: serviceUrl },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  }
}

function generateJsonLd(service: ServiceData) {
  const serviceUrl = `${baseUrl}/services/${service.slug}`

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
      contactPoint: { '@type': 'ContactPoint', email: 'support@expertsolutionoutsourcingbpo.com', contactType: 'customer service' },
    },
    areaServed: { '@type': 'Place', name: 'Worldwide' },
    serviceType: service.title,
    url: serviceUrl,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'USD' },
    },
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '147', bestRating: '5', worstRating: '1' },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${baseUrl}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: serviceUrl },
    ],
  }

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Expert Solution Outsourcing',
    url: baseUrl,
    logo: `${baseUrl}/favicon.jpg`,
    description: 'Streamline operations, scale marketing, and accelerate growth with our proprietary frameworks.',
    contactPoint: { '@type': 'ContactPoint', email: 'support@expertsolutionoutsourcingbpo.com', contactType: 'customer service' },
    areaServed: 'Worldwide',
    numberOfEmployees: { '@type': 'QuantitativeValue', value: 3201 },
  }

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

  if (!service) notFound()

  const relatedServices = getRelatedServices(slug)
  const { serviceSchema, faqSchema, breadcrumbSchema, organizationSchema, howToSchema } = generateJsonLd(service)

  return (
    <div className="min-h-screen bg-background">
      <Script id="service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="organization-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Script id="howto-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />

      <Header />

      {/* Hero */}
      <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-10" aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors duration-[var(--duration-fast)]">Home</Link></li>
              <li>/</li>
              <li><Link href="/services" className="hover:text-foreground transition-colors duration-[var(--duration-fast)]">Services</Link></li>
              <li>/</li>
              <li className="text-foreground font-medium">{service.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-4">{service.framework}</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                {slug === "transformation" ? (
                  <TypingText
                    phrases={[
                      "Business Transformation",
                      "Automation Solutions",
                      "Digital Marketing That Scales",
                      "Smarter Staffing Solutions",
                    ]}
                  />
                ) : (
                  service.title
                )}
              </h1>
              <p className="text-xl text-foreground font-medium mb-4">{service.tagline}</p>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">{service.longDescription}</p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)] group"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-[var(--duration-fast)]" />
                </Link>
                <Link
                  href="/roi-calculator"
                  className="inline-flex items-center gap-2 border border-border text-foreground hover:bg-surface px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]"
                >
                  Calculate ROI
                </Link>
              </div>
            </div>

            <div className="border border-border bg-surface p-12 flex flex-col items-center justify-center text-center">
              <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-6">{service.framework}</p>
              <div className="font-display text-6xl sm:text-7xl font-bold text-foreground tabular-nums mb-3">
                <AnimatedCounter end={service.statValue} suffix={service.statSuffix.replace(String(service.statValue), '')} />
              </div>
              <p className="text-muted-foreground">Proven Results</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 sm:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">What&apos;s Included</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Comprehensive solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {service.features.map((feature, index) => (
              <div key={index} className="bg-background p-8 flex items-center gap-4">
                <span className="w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0"></span>
                <span className="text-foreground font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Why Choose Us</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-8">
                Why Choose {service.framework}?
              </h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 bg-brand rounded-full flex-shrink-0 mt-2.5"></span>
                    <span className="text-muted-foreground leading-relaxed">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-border p-8 sm:p-10 bg-surface">
              <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-6">{service.framework}</p>
              <blockquote className="text-xl text-foreground italic mb-8 leading-relaxed">
                &ldquo;Expert Solution&apos;s {service.title.toLowerCase()} transformed our business. The results exceeded our expectations.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
                  C
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Satisfied Client</div>
                  <div className="text-muted-foreground text-xs">Enterprise Customer</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Our Process</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              How {service.framework} Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
            {service.process.map((step, index) => (
              <div key={index} className="bg-background p-8 lg:p-10">
                <div className="text-xs font-mono text-muted-foreground tracking-widest mb-4">{step.step}</div>
                <h3 className="font-display text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 bg-background" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">FAQ</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Frequently Asked Questions
            </h2>
          </div>
          <ServicePageClient faqs={service.faqs} gradient={service.gradient} />
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-20 sm:py-28 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl mb-16">
              <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Explore More</p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                Related Services
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
              {relatedServices.map((related, index) => (
                <Link
                  key={index}
                  href={`/services/${related.slug}`}
                  className="group bg-background p-8 hover:bg-surface transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <p className="text-xs font-semibold text-brand uppercase tracking-widest mb-3">{related.framework}</p>
                  <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-brand transition-colors duration-[var(--duration-fast)]">
                    {related.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{related.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-background leading-tight mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-background/70 mb-10 leading-relaxed">
              Let&apos;s discuss how {service.framework} can help you achieve your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-brand hover:bg-brand-hover text-primary-foreground px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)] group"
              >
                Schedule Consultation
                <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-[var(--duration-fast)]" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border border-background/20 text-background hover:bg-background/10 px-8 py-4 font-semibold transition-colors duration-[var(--duration-fast)]"
              >
                <ArrowLeft className="w-4 h-4" />
                All Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BlogCarousel
        limit={4}
        title="Related Insights"
        subtitle={`Discover insights about ${service.title.toLowerCase()} and business growth`}
      />

      <Footer />
    </div>
  )
}
