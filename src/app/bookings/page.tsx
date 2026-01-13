import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function BookingsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900">
      <Header />

      <section className="relative overflow-hidden pt-20 bg-slate-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-indigo-500/8 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-purple-500/8 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-200 bg-clip-text text-transparent text-center">
            Book Your Consultation
          </h1>
          <p className="text-base sm:text-lg lg:text-xl mb-10 text-gray-300 text-center max-w-3xl mx-auto">
            Schedule a meeting with our experts using our booking system
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl border border-white/10 p-4 sm:p-6 lg:p-8 shadow-2xl">
              <iframe
                width='100%'
                height='750px'
                src='https://expertsolutionoutsourcing.zohobookings.com/portal-embed#/4778565000000047050'
                frameBorder='0'
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
