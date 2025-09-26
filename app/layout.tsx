import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Royal Ace Casino - Premium Online Gaming Experience',
  description: 'Experience the ultimate online casino with premium games, exclusive bonuses, and VIP treatment at Royal Ace Casino.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}