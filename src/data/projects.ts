export interface Project {
  id: string
  title: string
  summary: string
  description: string
  techStack: string[]
  liveUrl?: string
  codeUrl?: string
  caseStudyUrl?: string
  screenshot: string
  demoGif: string
  problem: string
  approach: string
  architecture?: string
  challenges: string[]
  metrics: string[]
}

export const projects: Project[] = [
  {
    id: 'snapfans',
    title: 'SnapFans Project',
    summary: 'Social platform for influencers to monetize exclusive content',
    description: 'SnapFans is a platform that allows influencers to post exclusive content (photos and videos) for their paid fans. Fans purchase tokens to view content from influencers they follow. The platform provides a seamless experience for users to engage with their favorite creators while enabling influencers to monetize their content.',
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'JWT'],
    caseStudyUrl: '/projects/snapfans',
    screenshot: '/projects/snapfans-screenshot.jpg',
    demoGif: '/projects/snapfans-demo.gif',
    problem: 'Influencers needed a dedicated platform to monetize their exclusive content while fans wanted easy access to premium content from their favorite creators.',
    approach: 'Built a full-stack application with React frontend, Node.js backend, PostgreSQL database, and JWT authentication. Implemented admin panel for content management and token-based payment system.',
    architecture: 'Frontend: React.js with responsive design. Backend: Node.js with Express. Database: PostgreSQL. Authentication: JWT-based system.',
    challenges: [
      'Implementing secure token-based payment system',
      'Managing large volumes of media content uploads',
      'Ensuring real-time updates for fan activities and influencer statistics',
      'Designing intuitive admin panel for content management'
    ],
    metrics: [
      'Admin Panel Development: Led the development of the admin panel for managing user accounts and content',
      'User Authentication: Implemented secure login/signup with JWT authentication',
      'Fan & Influencer Management: Designed systems for managing accounts and tracking activities',
      'Revenue Tracking: Developed features to track and display influencer revenue',
      'Content Management: Enabled influencers to upload and manage exclusive content',
      'Token System: Integrated seamless token purchasing and balance updates',
      'Real-Time Data: Implemented real-time updates for activities and statistics',
      'User Analytics: Added tracking and reporting for engagement insights'
    ]
  },
  {
    id: 'vacanza-stays',
    title: 'Vacanza Stays Project',
    summary: 'Online vacation rental platform similar to Airbnb',
    description: 'Vacanza Stays is an online platform that provides users with the ability to book vacation rentals, similar to Airbnb. The platform integrates listings from third-party services like Hostway and Partner X, while also showcasing its own curated hotels, homestays, and vacation properties.',
    techStack: ['Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Third-Party APIs'],
    caseStudyUrl: '/projects/vacanza-stays',
    screenshot: '/projects/vacanza-stays-screenshot.jpg',
    demoGif: '/projects/vacanza-stays-demo.gif',
    problem: 'Travelers needed a comprehensive platform to discover and book diverse vacation accommodations, while property owners wanted an easy way to list and manage their properties.',
    approach: 'Developed a scalable full-stack platform using Next.js for frontend, Node.js with TypeScript for backend, and PostgreSQL for data management. Integrated multiple third-party APIs and implemented comprehensive booking and payment systems.',
    architecture: 'Frontend: Next.js with App Router. Backend: Node.js with TypeScript. Database: PostgreSQL. APIs: Integrated Hostway, Partner X, and payment gateways.',
    challenges: [
      'Integrating multiple third-party APIs for property listings',
      'Implementing complex booking and reservation systems',
      'Managing real-time availability and pricing updates',
      'Ensuring secure payment processing and transaction handling',
      'Designing responsive admin panel for property management'
    ],
    metrics: [
      'Backend Development: Built Node.js backend for API requests and database interactions',
      'Scalable Architecture: Developed system capable of handling high user volumes',
      'Third-Party API Integration: Integrated Hostway and Partner X APIs',
      'API Development: Developed internal APIs for Vacanza\'s own property listings',
      'Admin Panel: Created comprehensive admin panel for property and booking management',
      'Payment Integration: Implemented secure booking and payment processing',
      'Booking System: Developed real-time availability checking and reservation creation',
      'User Authentication: Implemented secure authentication for owners and customers',
      'Real-Time Data: Incorporated real-time updates for availability and bookings',
      'Performance Optimization: Focused on optimizing load times and responsiveness'
    ]
  }
]
