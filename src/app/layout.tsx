import type { Metadata } from 'next'
import { Inter, Montserrat } from 'next/font/google'
import Navbar from '@/components/Navbar'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Portfolio',
  description: '작업을 소개하는 포트폴리오입니다.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased bg-pure-white text-pure-black">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
