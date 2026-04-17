'use client'

import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="col-span-1 md:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img
                src="/white_logo.png"
                alt="Expert Solution Outsourcing"
                className="h-10 w-auto"
              />
            </Link>
            <p className="text-muted-foreground max-w-md leading-relaxed mb-8 text-sm">
              Transforming businesses globally through innovative frameworks, cutting-edge technology,
              and exceptional talent deployment across 19+ countries.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/ExpertSolutionHRClarkus/"
                aria-label="Follow us on Facebook"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] min-w-[44px]"
              >
                <span className="text-sm font-bold">f</span>
              </a>
              <a
                href="https://www.linkedin.com/company/expert-solution-outsourcing"
                aria-label="Follow us on LinkedIn"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] min-w-[44px]"
              >
                <span className="text-sm font-bold">in</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-widest mb-6">Services</h3>
            <ul className="space-y-1">
              {[
                { label: 'Digital Marketing', href: '/services/marketing' },
                { label: 'Global Staffing', href: '/services/staffing' },
                { label: 'Software Development', href: '/services/software-development' },
                { label: 'Business Transformation', href: '/services/transformation' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] flex items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold text-foreground text-sm uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-1">
              <li>
                <a
                  href="mailto:support@expertsolutionoutsourcingbpo.com"
                  className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] flex items-center break-all"
                >
                  support@expertsolutionoutsourcingbpo.com
                </a>
              </li>
              {[
                { label: 'Contact Us', href: '/contact' },
                { label: 'About Us', href: '/about' },
                { label: 'Portfolio', href: '/portfolio' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-[var(--duration-fast)] min-h-[44px] flex items-center"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/chat"
                  className="inline-flex items-center gap-2 mt-2 py-2 text-sm font-semibold text-brand hover:text-brand-hover transition-colors duration-[var(--duration-fast)] min-h-[44px]"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
                  </span>
                  Live Chat
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Expert Solution Outsourcing. Transforming businesses worldwide.
          </p>
        </div>
      </div>
    </footer>
  )
}
