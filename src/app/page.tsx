import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServiceCards } from "@/components/service-cards"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <Hero />
        <ServiceCards />
        <Testimonials />
      </main>
      <Footer />
    </div>
  )
}
