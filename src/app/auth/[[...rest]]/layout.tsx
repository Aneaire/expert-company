import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Authentication | Expert Solution Outsourcing",
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    nocache: true,
  },
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
