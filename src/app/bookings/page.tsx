import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function BookingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-28 sm:pt-32 lg:pt-36 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-medium text-brand uppercase tracking-widest mb-4">Schedule</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
              Book Your Consultation
            </h1>
            <p className="text-lg text-muted-foreground">
              Schedule a meeting with our experts using our booking system.
            </p>
          </div>

          <div className="max-w-4xl border border-border">
            <iframe
              width="100%"
              height="750px"
              src="https://expertsolutionoutsourcing.zohobookings.com/portal-embed#/4778565000000047050"
              frameBorder="0"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
