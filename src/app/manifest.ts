import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Expert Solution Outsourcing',
    short_name: 'Expert Solution',
    description: 'Transform your business with proprietary frameworks. 147+ businesses transformed across 19+ countries.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0f172a',
    theme_color: '#7c3aed',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/images/white_logo.jpg',
        sizes: '192x192',
        type: 'image/jpeg',
        purpose: 'any'
      },
      {
        src: '/images/white_logo.jpg',
        sizes: '512x512',
        type: 'image/jpeg',
        purpose: 'maskable'
      }
    ],
    categories: [
      'business',
      'productivity',
      'utilities'
    ],
    lang: 'en',
    dir: 'ltr',
    prefer_related_applications: false
  }
}
