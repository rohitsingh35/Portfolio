import Navigation from '@/components/Navigation'
import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-gray-900 dark:text-white mb-4">
            404
          </h1>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300 mb-8">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Go Home
            </Link>
            <Link
              href="/projects"
              className="border border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
