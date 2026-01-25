import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'LifeSphere - Smart Living & Community Platform',
  description: 'Your Life Dashboard for habits, mental wellness, and community connection',
  manifest: '/manifest.json',
  themeColor: '#3b82f6',
  icons: {
    icon: '/favicon.ico',
    apple: '/icon-192.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'LifeSphere',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" />
        <script dangerouslySetInnerHTML={{
          __html: `
            // Suppress third-party extension errors (MetaMask, etc.)
            window.addEventListener('error', (e) => {
              if (e.filename && e.filename.includes('chrome-extension')) {
                e.preventDefault();
                e.stopPropagation();
                return false;
              }
              if (e.message && (
                e.message.includes('MetaMask') ||
                e.message.includes('chrome-extension') ||
                e.message.includes('moz-extension')
              )) {
                e.preventDefault();
                e.stopPropagation();
                return false;
              }
            }, true);
            
            window.addEventListener('unhandledrejection', (e) => {
              if (e.reason && e.reason.message && (
                e.reason.message.includes('MetaMask') ||
                e.reason.message.includes('chrome-extension')
              )) {
                e.preventDefault();
                e.stopPropagation();
              }
            });
            
            if ('serviceWorker' in navigator) {
              window.addEventListener('load', () => {
                navigator.serviceWorker.register('/sw.js')
                  .then((reg) => console.log('SW registered'))
                  .catch((err) => console.log('SW failed'));
              });
            }
          `
        }} />
      </body>
    </html>
  )
}
