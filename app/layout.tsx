import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Stripe Health Monitor — Catch Account Suspension Before It Happens',
  description: 'Early warning system tracking Stripe account health signals, transaction patterns, and risk indicators to prevent account suspension.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cc801633-fa21-4897-8723-5f008344fe83"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
