'use client'

import Navigation from '@/components/Navigation'
import Container from '@/components/Container'
import Image from 'next/image'
import { motion } from 'framer-motion'



export default function About() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <motion.section
        className="pt-24 pb-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <Container>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                About Me
              </h1>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {process.env.NEXT_PUBLIC_BIO || '{{YOUR_BIO}}'}
              </p>

              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight mb-4">Skills</h2>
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
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 hover:shadow-lg"
              >
                Download Resume
              </a>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="relative w-64 h-64 mx-auto mb-4">
                <Image
                  src="/avatar.jpg"
                  alt={process.env.NEXT_PUBLIC_NAME || 'Rohit Singh Rawat'}
                  fill
                  className="rounded-full object-cover shadow-2xl"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </motion.section>
    </main>
  )
}
