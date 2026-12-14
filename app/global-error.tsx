'use client'

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#F1F3FA', color: '#1D2140', fontFamily: 'system-ui, sans-serif' }}>
        <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
          <div>
            <h1 style={{ fontSize: 40, margin: 0 }}>Something went wrong</h1>
            <p style={{ color: '#5B6080', fontSize: 18 }}>The page failed to load.</p>
            <button
              onClick={() => reset()}
              style={{ marginTop: 16, padding: '12px 24px', borderRadius: 12, border: 0, background: '#1D2140', color: '#fff', fontSize: 16, fontWeight: 600, cursor: 'pointer' }}
            >
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}
