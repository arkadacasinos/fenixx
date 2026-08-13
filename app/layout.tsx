import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fenix Casino — обзор, зеркало, официальный сайт и игра онлайн 2026',
  description: 'Честный обзор Fenix Casino: как найти официальный сайт и зеркало, проверить адрес, понять правила и играть онлайн осознанно. Практичный гид без лишнего шума, обещаний лёгкого выигрыша и сомнительных ссылок.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f3ee',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className="bg-background">
      <body>{children}</body>
    </html>
  )
}
