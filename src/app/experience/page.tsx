'use client'

import Navigation from '@/components/Navigation'
import Container from '@/components/Container'
import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Smart Info Care Solution',
    position: 'Full Stack Developer',
    period: '2024-08 - Current',
    location: 'Mohali, India',
    achievements: [
      'Developed responsive web apps using React.js, Next.js, and Node.js, with TypeScript for backend development',
      'Integrated third-party APIs (e.g., Hostway, Partner X) and implemented third-party APIs like Stripe and PayPal',
      'Built secure authentication systems (JWT) and designed admin panels for managing user data and content',
      'Optimized performance and ensured real-time updates for key features like bookings, revenue tracking, and content management'
    ]
  },
  {
    company: 'Eminenece Technology Private Limited',
    position: 'MERN Stack Developer',
    period: '2022-04 - 2024-07',
    location: 'Mohali, India',
    achievements: [
      'Developed and maintained full-stack web apps using the MERN stack, delivering projects that included blockchain and Next.js with Supabase',
      'Integrated third-party APIs, managed realtime databases and authentication with Firebase and Supabase, and created responsive UIs with React.js',
      'Collaborated with teams for timely delivery and mentored junior developers'
    ]
  },
  {
    company: 'CONJOINIX TECHNOLOGIES PRIVATE LIMITED',
    position: 'Junior Developer',
    period: '2021-09 - 2022-04',
    location: 'Chandigarh, India',
    achievements: [
      'Collaborated with the development team to build and maintain web applications, gaining expertise in React, Node.js, and MySQL',
      'Assisted in designing visually appealing and responsive websites, ensuring a seamless user experience',
      'Contributed to the development and management of content across various web projects'
    ]
  }
]



export default function Experience() {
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
          <div className="text-center mb-12">
            <motion.h1
              className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Professional Experience
            </motion.h1>
            <motion.p
              className="text-lg text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              My journey in software development and the impact I've made along the way.
            </motion.p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-600 dark:bg-blue-400"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  className="relative flex items-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full border-4 border-white dark:border-gray-900"></div>

                  {/* Content */}
                  <div className="ml-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white">
                          {exp.position}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-semibold">
                          {exp.company}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {exp.location}
                        </p>
                      </div>
                      <span className="text-gray-500 dark:text-gray-400 text-sm mt-2 md:mt-0">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start">
                          <span className="text-blue-600 dark:text-blue-400 mr-2 mt-1">•</span>
                          <span className="text-gray-700 dark:text-gray-300">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </motion.section>
    </main>
  )
}
