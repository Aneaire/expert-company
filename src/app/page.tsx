import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServiceCards } from "@/components/service-cards"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <ServiceCards />
      </main>
      <Footer />
    </div>
  )
}
