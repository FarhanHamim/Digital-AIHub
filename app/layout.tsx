import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VoiceChatbot from '@/components/VoiceChatbot'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  variable: '--font-header',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'UNDP Digital & AI Hub - Bangladesh',
  description: 'A catalytic enabler of digital innovation and responsible AI to drive inclusive, sustainable development',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${inter.variable} font-body antialiased`}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <VoiceChatbot />
      </body>
    </html>
  )
}

