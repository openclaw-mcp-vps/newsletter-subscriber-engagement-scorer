import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EngageScore — Score Subscriber Engagement to Improve Deliverability',
  description: 'Analyze email engagement patterns, identify disengaged subscribers, and protect your sender reputation before it hurts deliverability rates.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4a910014-7cbb-4ca2-8c5b-4cd0ede9b5de"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
