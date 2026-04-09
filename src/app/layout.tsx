import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LiveChat } from "@/components/live-chat";
import { ClerkProvider } from '@clerk/nextjs';
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import { Analytics } from '@vercel/analytics/next';
import { ConvexClientProvider } from "@/components/convex-provider";
import { PostHogProvider } from "@/components/posthog-provider";

const displayFont = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

const bodyFont = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const monoFont = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com'),
  title: "Expert Solution Outsourcing - Transform Your Business",
  description: "Streamline operations, scale marketing, and accelerate growth with our proprietary frameworks. From process automation to global staffing, we deliver measurable results.",
  icons: {
    icon: "/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <ConvexClientProvider>
        <html lang="en" suppressHydrationWarning={true}>
          <body
            className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable} font-sans antialiased dark`}
          >
            <ThemeProvider
              attribute="data-theme"
              defaultTheme="dark"
              enableSystem={false}
              disableTransitionOnChange
            >
              <PostHogProvider>
                {children}
                <LiveChat />
                <Toaster />
                <Analytics />
              </PostHogProvider>
            </ThemeProvider>
          </body>
        </html>
      </ConvexClientProvider>
    </ClerkProvider>
  );
}
