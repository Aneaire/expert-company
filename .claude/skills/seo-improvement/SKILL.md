---
name: nextjs-seo
description: Next.js SEO optimization with metadata API, Open Graph, structured data, sitemaps, and performance best practices. Use when Claude needs to implement SEO for Next.js applications including meta tags, social sharing, schema markup, sitemap generation, or improving search engine visibility.
---

# Next.js SEO

Comprehensive SEO implementation for Next.js 13+ applications using the App Router and Metadata API.

## Metadata API (App Router)

### Static Metadata

Export metadata object from page or layout:

```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Page Title',
  description: 'Page description for search engines',
  keywords: ['keyword1', 'keyword2'],
  authors: [{ name: 'Author Name' }],
  creator: 'Creator Name',
  publisher: 'Publisher Name',
  openGraph: {
    title: 'OG Title',
    description: 'OG Description',
    url: 'https://example.com',
    siteName: 'Site Name',
    images: [{
      url: 'https://example.com/og-image.jpg',
      width: 1200,
      height: 630,
      alt: 'Image description',
    }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Twitter Title',
    description: 'Twitter Description',
    creator: '@username',
    images: ['https://example.com/twitter-image.jpg'],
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
  alternates: {
    canonical: 'https://example.com/page',
    languages: {
      'en-US': 'https://example.com/en-US',
      'es-ES': 'https://example.com/es-ES',
    },
  },
}
```

### Dynamic Metadata

Generate metadata based on page params or data:

```typescript
import type { Metadata } from 'next'

type Props = {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await fetchData(params.id)
  
  return {
    title: data.title,
    description: data.description,
    openGraph: {
      images: [data.imageUrl],
    },
  }
}
```

### Template Titles

Create consistent title patterns:

```typescript
// Root layout
export const metadata: Metadata = {
  title: {
    template: '%s | Site Name',
    default: 'Site Name',
  },
}

// Child page
export const metadata: Metadata = {
  title: 'Page Title', // Renders as "Page Title | Site Name"
}
```

## Structured Data (JSON-LD)

Add structured data for rich search results:

```typescript
export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Article Headline',
    image: 'https://example.com/image.jpg',
    datePublished: '2024-01-01T08:00:00+00:00',
    dateModified: '2024-01-02T09:00:00+00:00',
    author: [{
      '@type': 'Person',
      name: 'Author Name',
      url: 'https://example.com/author',
    }],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Page content */}
    </>
  )
}
```

### Common Schema Types

**Organization:**
```typescript
{
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Company Name',
  url: 'https://example.com',
  logo: 'https://example.com/logo.png',
  sameAs: [
    'https://twitter.com/company',
    'https://linkedin.com/company/company',
  ],
}
```

**Product:**
```typescript
{
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Product Name',
  image: 'https://example.com/product.jpg',
  description: 'Product description',
  brand: {
    '@type': 'Brand',
    name: 'Brand Name',
  },
  offers: {
    '@type': 'Offer',
    price: '29.99',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
  },
}
```

**Breadcrumb:**
```typescript
{
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{
    '@type': 'ListItem',
    position: 1,
    name: 'Home',
    item: 'https://example.com',
  }, {
    '@type': 'ListItem',
    position: 2,
    name: 'Category',
    item: 'https://example.com/category',
  }],
}
```

## Sitemap Generation

Create `app/sitemap.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://example.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: 'https://example.com/about',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ]
}
```

### Dynamic Sitemap

```typescript
export default async function sitemap(): MetadataRoute.Sitemap {
  const posts = await getPosts()
  
  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `https://example.com/blog/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: 'weekly',
    priority: 0.7,
  }))

  return [
    {
      url: 'https://example.com',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 1,
    },
    ...postEntries,
  ]
}
```

## Robots.txt

Create `app/robots.ts`:

```typescript
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: 'https://example.com/sitemap.xml',
  }
}
```

### Multiple Rules

```typescript
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: '/api/',
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/private/'],
        crawlDelay: 10,
      },
    ],
    sitemap: 'https://example.com/sitemap.xml',
  }
}
```

## Canonical URLs

Always set canonical URLs to prevent duplicate content:

```typescript
export const metadata: Metadata = {
  alternates: {
    canonical: 'https://example.com/canonical-path',
  },
}
```

For dynamic pages:

```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    alternates: {
      canonical: `https://example.com/page/${params.slug}`,
    },
  }
}
```

## Image Optimization

Use Next.js Image component for SEO:

```typescript
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Descriptive alt text for SEO"
  width={1200}
  height={630}
  priority={false} // Set true for above-fold images
/>
```

## Performance Optimization

### Font Optimization

```typescript
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  )
}
```

### Script Optimization

Load third-party scripts efficiently:

```typescript
import Script from 'next/script'

<Script
  src="https://example.com/script.js"
  strategy="lazyOnload" // or "afterInteractive"
/>
```

## Internationalization (i18n)

Set up language alternatives:

```typescript
export const metadata: Metadata = {
  alternates: {
    languages: {
      'en-US': 'https://example.com/en-US',
      'de-DE': 'https://example.com/de-DE',
      'es-ES': 'https://example.com/es-ES',
    },
  },
}
```

Add hreflang in layout:

```typescript
<html lang="en">
  <head>
    <link rel="alternate" hrefLang="en" href="https://example.com/en" />
    <link rel="alternate" hrefLang="de" href="https://example.com/de" />
    <link rel="alternate" hrefLang="x-default" href="https://example.com" />
  </head>
</html>
```

## SEO Checklist

Critical items for every page:
- Unique, descriptive title (50-60 chars)
- Compelling meta description (150-160 chars)
- Canonical URL
- Open Graph tags for social sharing
- Twitter Card metadata
- Structured data (JSON-LD) when applicable
- Responsive meta viewport tag
- Alt text for all images
- Semantic HTML (h1, h2, article, nav, etc.)
- Sitemap.xml inclusion
- Robots.txt configuration
- HTTPS enabled
- Mobile-friendly design
- Fast page load (Core Web Vitals)

## Common Patterns

### Blog Post SEO

```typescript
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)
  
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      images: [{ url: post.coverImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
    alternates: {
      canonical: `https://example.com/blog/${params.slug}`,
    },
  }
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    image: post.coverImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      '@type': 'Person',
      name: post.author,
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>{/* content */}</article>
    </>
  )
}
```

### E-commerce Product SEO

```typescript
export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const product = await getProduct(params.id)
  
  return {
    title: `${product.name} - ${product.price}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      type: 'product',
      images: product.images.map(img => ({ url: img })),
    },
    alternates: {
      canonical: `https://example.com/products/${params.id}`,
    },
  }
}

export default function Product({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)
  
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: { '@type': 'Brand', name: product.brand },
    offers: {
      '@type': 'Offer',
      url: `https://example.com/products/${params.id}`,
      priceCurrency: 'USD',
      price: product.price,
      availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* product UI */}
    </>
  )
}
```

## Verification and Testing

Use these tools to verify SEO implementation:
- Google Search Console
- Google Rich Results Test
- PageSpeed Insights
- Lighthouse (built into Chrome DevTools)
- Meta Tags Debugger (Facebook)
- Card Validator (Twitter)
- Schema Markup Validator
- Mobile-Friendly Test

Check that sitemap is accessible at `/sitemap.xml` and robots.txt at `/robots.txt`.
