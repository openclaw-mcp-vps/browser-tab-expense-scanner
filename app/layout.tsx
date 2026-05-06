import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tab Expense Scanner — Scan Open Tabs for Business Expenses',
  description: 'Browser extension that scans receipt tabs, extracts expense data, and exports to QuickBooks or Xero. Built for freelancers and small business owners.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="36472050-d10f-490a-96f4-5a9009eef5c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
