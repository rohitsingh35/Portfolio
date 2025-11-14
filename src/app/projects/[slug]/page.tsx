import Navigation from '@/components/Navigation'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.id,
  }))
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)

  if (!project) {
    return {
      title: 'Project Not Found',
    }
  }

  return {
    title: `${project.title} | {{YOUR_NAME}}`,
    description: project.description,
  }
}

export default async function ProjectCaseStudy({ params }: PageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.id === slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navigation />

      <article className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <Link
              href="/projects"
              className="text-blue-600 dark:text-blue-400 hover:underline mb-4 inline-block"
            >
              ← Back to Projects
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {project.title}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  Live Demo
                </a>
              )}
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-gray-300 dark:border-gray-600 hover:border-blue-600 dark:hover:border-blue-400 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 px-6 py-2 rounded-lg font-medium transition-colors duration-200"
                >
                  View Code
                </a>
              )}
            </div>
          </header>

          {/* Demo GIF */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Demo</h2>
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <Image
                src={project.demoGif}
                alt={`${project.title} demo`}
                fill
                className="object-cover"
              />
            </div>
          </section>

          {/* Problem */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">The Problem</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {project.problem}
            </p>
          </section>

          {/* Approach */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">The Approach</h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              {project.approach}
            </p>
            {project.architecture && (
              <div>
                <h3 className="text-lg font-medium mb-2">Architecture</h3>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {project.architecture}
                </p>
              </div>
            )}
          </section>

          {/* Challenges */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Key Challenges</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {project.challenges.map((challenge, index) => (
                <li key={index}>{challenge}</li>
              ))}
            </ul>
          </section>

          {/* Metrics */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Results & Metrics</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {project.metrics.map((metric, index) => (
                <li key={index}>{metric}</li>
              ))}
            </ul>
          </section>

          {/* Screenshots */}
          <section className="mb-12">
            <h2 className="text-2xl font-semibold mb-4">Screenshots</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative aspect-video rounded-lg overflow-hidden">
                <Image
                  src={project.screenshot}
                  alt={`${project.title} screenshot`}
                  fill
                  className="object-cover"
                />
              </div>
              {/* Add more screenshots if available */}
            </div>
          </section>
        </div>
      </article>
    </main>
  )
}
