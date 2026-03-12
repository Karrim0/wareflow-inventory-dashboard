import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Noto_Kufi_Arabic } from "next/font/google"
import "./globals.css"
import { LanguageProvider } from "@/contexts/language-context"

const _geist = Geist({ subsets: ["latin"], variable: "--font-sans" })
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const _notoKufiArabic = Noto_Kufi_Arabic({ 
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
})

export const metadata: Metadata = {
  title: "WareFlow - نظام إدارة المستودعات",
  description: "نظام شامل لإدارة المستودعات والفواتير ومتابعة الدفعات",
  manifest: "/manifest.json",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={`dark ${_geist.variable} ${_geistMono.variable} ${_notoKufiArabic.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#1a1a1a" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
