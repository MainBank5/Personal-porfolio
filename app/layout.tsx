import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: 'Eliud Karuga | DevOps Engineer',
  description: 'Eliud Karuga - DevOps Engineer & Backend Developer. Building scalable infrastructure and robust backend systems.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/assets/portfolio-image.jpg',
        media: '(prefers-color-scheme: light)',
        type: 'image/jpeg',
      },
      {
        url: '/assets/portfolio-image.jpg',
        media: '(prefers-color-scheme: dark)',
        type: 'image/jpeg',
      },
    ],
    apple: '/assets/portfolio-image.jpg',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a2332',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
