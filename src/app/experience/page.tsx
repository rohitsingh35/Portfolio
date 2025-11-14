import Navigation from '@/components/Navigation'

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

export const metadata = {
  title: 'Experience | Rohit Singh Rawat',
  description: 'My professional experience and career journey in software development.',
}

export default function Experience() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Professional Experience
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              My journey in software development and the impact I've made along the way.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-600 dark:bg-blue-400"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative flex items-start">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-blue-600 dark:bg-blue-400 rounded-full border-4 border-white dark:border-gray-900"></div>

                  {/* Content */}
                  <div className="ml-16 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {exp.position}
                        </h3>
                        <p className="text-blue-600 dark:text-blue-400 font-medium">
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
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
