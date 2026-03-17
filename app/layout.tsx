import type { Metadata } from 'next'
import './globals.css'
import Cursor from '@/components/Cursor'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Troydon Luicien — Developer',
  description: 'Full-Stack Developer with 7 years of experience in cloud, AI, and scalable software. Based in West Auckland, NZ.',
  keywords: ['developer', 'cloud', 'AWS', 'Azure', 'React', 'C#', 'Python', 'New Zealand'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Cursor />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 2 }}>
          {children}
        </main>
      </body>
    </html>
  )
}
