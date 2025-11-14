'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-32">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Hi, I'm{' '}
            <span className="text-blue-600 dark:text-blue-400">
              {process.env.NEXT_PUBLIC_NAME || 'Rohit Singh Rawat'}
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 font-light">
            {process.env.NEXT_PUBLIC_TITLE || 'MERN Stack Developer'}
          </p>
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            {process.env.NEXT_PUBLIC_BIO || 'Dedicated MERN Stack Developer with 3+ years of hands-on experience in building scalable, high-performance web applications and services. Expertise in MongoDB, Express.js, React.js, and Node.js, delivering robust, user-friendly solutions that meet business needs.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/projects"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 hover:shadow-lg"
          >
            View Projects
          </Link>
          <a
            href="/resume.pdf"
            download
            className="border-2 border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-8 py-3 rounded-lg font-semibold transition-all duration-200 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 hover:shadow-lg"
          >
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  )
}
