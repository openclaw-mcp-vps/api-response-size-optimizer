import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "API Response Size Optimizer — Detect Oversized API Responses",
  description: "Monitor API responses, identify unnecessarily large payloads, and get actionable optimization recommendations with cost impact analysis."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="2d1aaf42-7b91-4385-b2f2-24f04c1e70aa"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
