import Link from 'next/link'
import './globals.css'

export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">404 - Not Found</h1>
            <p className="text-foreground/70 mb-8">The page you are looking for does not exist.</p>
            <Link href="/" className="bg-white text-black px-6 py-2 rounded-full hover:bg-white/90 transition">
              Back to home
            </Link>
          </div>
        </div>
      </body>
    </html>
  )
}
