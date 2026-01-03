import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata = {
  title: "Bank Quiz App",
  description: "Interactive quiz application with multiple categories",
  generator: "v0.app",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
}

export const viewport = {
  themeColor: "#3b82f6",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://polyfill.io/v3/polyfill.min.js?features=es6"></script>
        <script async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js"></script>
      </head>
      <body className={`${geistSans.className}`} suppressHydrationWarning>{children}</body>
    </html>
  )
}
