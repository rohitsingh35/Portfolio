import Navigation from '@/components/Navigation'
import Image from 'next/image'

export const metadata = {
  title: 'About | Rohit Singh Rawat',
  description: 'Dedicated MERN Stack Developer with 3+ years of hands-on experience in building scalable, high-performance web applications and services.',
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                About Me
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {process.env.NEXT_PUBLIC_BIO || '{{YOUR_BIO}}'}
              </p>

              <div className="mb-8">
                <h2 className="text-2xl font-semibold mb-4">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {[
                    'JavaScript',
                    'TypeScript',
                    'React',
                    'Next.js',
                    'Node.js',
                    'Python',
                    'PostgreSQL',
                    'MongoDB',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="/resume.pdf"
                download
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
              >
                Download Resume
              </a>
            </div>

            <div className="text-center">
              <div className="relative w-64 h-64 mx-auto mb-4">
                <Image
                  src="/avatar.jpg"
                  alt={process.env.NEXT_PUBLIC_NAME || 'Rohit Singh Rawat'}
                  fill
                  className="rounded-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
