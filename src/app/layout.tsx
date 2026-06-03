import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import config from "../../site.config.json"
import Navbar from "@/components/sections/Navbar"
import Footer from "@/components/sections/Footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: config.businessName,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { primaryColor, primaryColorHover, primaryColorLight } = config.theme
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <style>{`
          :root {
            --brand-primary: ${primaryColor};
            --brand-primary-hover: ${primaryColorHover};
            --brand-primary-light: ${primaryColorLight};
          }
        `}</style>
      </head>
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}