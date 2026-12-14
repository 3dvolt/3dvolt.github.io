import type { Metadata } from 'next'
import '@fontsource-variable/outfit'
import './globals.css'

const description =
  'Diego V., software and AI engineer based in Italy: backend services, cloud infrastructure on AWS and Azure and production AI systems.'

export const metadata: Metadata = {
  metadataBase: new URL('https://3dvolt.github.io'),
  title: {
    default: 'Diego V. — Software and AI engineer',
    template: '%s — Diego V.',
  },
  description,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Diego V.',
    title: 'Diego V. — Software and AI engineer',
    description,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
