import { Header } from "@/components/header"
import { ServiceCards } from "@/components/service-cards"
import { Statistics } from "@/components/statistics"
import { Testimonials } from "@/components/testimonials"
import { BlogCarousel } from "@/components/blog-carousel"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <ServiceCards />
        <Statistics />
        <Testimonials />
        <BlogCarousel />
      </main>
      <Footer />
    </div>
  )
}
