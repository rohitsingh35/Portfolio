import Navigation from '@/components/Navigation'
import Link from 'next/link'

// Sample blog posts - in a real app, these would come from a CMS or MDX files
const blogPosts = [
  {
    id: 'getting-started-nextjs',
    title: 'Getting Started with Next.js 14',
    excerpt: 'Learn how to build modern web applications with Next.js 14, including the new App Router and Server Components.',
    date: '2024-01-15',
    readTime: '5 min read',
    tags: ['Next.js', 'React', 'Tutorial'],
  },
  {
    id: 'typescript-best-practices',
    title: 'TypeScript Best Practices for React Developers',
    excerpt: 'Discover essential TypeScript patterns and practices to write more maintainable and type-safe React code.',
    date: '2024-01-10',
    readTime: '8 min read',
    tags: ['TypeScript', 'React', 'Best Practices'],
  },
  {
    id: 'tailwind-css-guide',
    title: 'Mastering Tailwind CSS: A Complete Guide',
    excerpt: 'From utility-first concepts to advanced patterns, learn everything you need to know about Tailwind CSS.',
    date: '2024-01-05',
    readTime: '12 min read',
    tags: ['Tailwind CSS', 'CSS', 'Frontend'],
  },
]

export const metadata = {
  title: 'Blog | {{YOUR_NAME}}',
  description: 'Thoughts on web development, technology, and software engineering.',
}

export default function Blog() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Blog
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Thoughts on web development, technology, and software engineering.
            </p>
          </div>

          <div className="space-y-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2 md:mb-0">
                    <Link
                      href={`/blog/${post.id}`}
                      className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </time>
                    <span className="mx-2">•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/blog/${post.id}`}
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Read more →
                </Link>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-400">
              More posts coming soon! Follow me on{' '}
              <a
                href={process.env.NEXT_PUBLIC_GITHUB_URL || '{{GITHUB_URL}}'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                GitHub
              </a>{' '}
              for updates.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
