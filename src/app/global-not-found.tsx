import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found' }

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="not-found">
          <h1>This page doesn’t exist</h1>
          <p className="lead" lang="es">
            Esta página no existe.
          </p>
          <div className="actions">
            {/* A full page load: this document sits outside both root layouts. */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a className="btn" href="/">
              Go to the portfolio
            </a>
            <a className="btn secondary" href="/es" lang="es">
              Ir al portfolio
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
