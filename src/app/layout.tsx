import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/lib/theme-context'

export const metadata: Metadata = {
  title: 'Puja CRM',
  description: 'Simple CRM app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-github-dark-canvas-default text-github-dark-fg-default">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}