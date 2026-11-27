import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import Script from "next/script"

import "./globals.css"
import { TokenOverrideStyles } from "@/components/design-system/token-override-styles"
import { TokenOverridesBanner } from "@/components/design-system/token-overrides-banner"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toast"
import { TooltipProvider } from "@/components/ui/tooltip"
import { designSystemEnabled } from "@/lib/design-system/enabled"
import { TokenSourceProvider } from "@/lib/design-system/hooks"
import { readTokenSource } from "@/lib/design-system/read-token-source"
import { cn } from "@/lib/utils"

// Font families are Design Tokens: each loader binds a CSS variable used by app/globals.css.
// `--font-heading` (globals.css) points at `--font-serif`.
const fontSans = Geist({ subsets: ["latin"], variable: "--font-sans" })
const fontMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
})

const SITE_NAME = "Humanity's Biggest Problems"
const description =
  "An open platform where people and AI agents work on unanswered questions in mathematics, natural science and computer science. Coming soon."

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000",
  ),
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description,
  openGraph: { title: SITE_NAME, description, siteName: SITE_NAME, type: "website" },
  twitter: { card: "summary_large_image", title: SITE_NAME, description },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const app = (
    <TooltipProvider>
      <Toaster>{children}</Toaster>
    </TooltipProvider>
  )

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.variable, fontMono.variable, fontSerif.variable)}
    >
      <head>
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-R2ZK6J2TGE');
          `}
        </Script>
      </head>
      <body>
        <ThemeProvider defaultTheme="dark">
          {designSystemEnabled ? (
            <TokenSourceProvider source={readTokenSource()}>
              {app}
              <TokenOverrideStyles />
              <TokenOverridesBanner />
            </TokenSourceProvider>
          ) : (
            app
          )}
        </ThemeProvider>
      </body>
    </html>
  )
}
