// components/Projects.tsx
export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-featured e-commerce platform with payment integration and inventory management.',
      image: '🛒',
      tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Prisma'],
      link: '#',
      github: '#'
    },
    {
      title: 'Task Management App',
      description: 'Real-time task management application with team collaboration features.',
      image: '✅',
      tags: ['React', 'Firebase', 'Tailwind', 'WebSocket'],
      link: '#',
      github: '#'
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio website for developers and designers with dark mode.',
      image: '🎨',
      tags: ['Next.js', 'Vercel', 'Figma', 'TypeScript'],
      link: '#',
      github: '#'
    },
    {
      title: 'Weather Dashboard',
      description: 'Weather forecast application with beautiful UI and location-based data.',
      image: '🌤️',
      tags: ['React', 'API', 'Chart.js', 'Geolocation'],
      link: '#',
      github: '#'
    },
    {
      title: 'Blog CMS',
      description: 'Content management system for bloggers with markdown support.',
      image: '📝',
      tags: ['Node.js', 'MongoDB', 'Express', 'JWT'],
      link: '#',
      github: '#'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media metrics and engagement tracking.',
      image: '📊',
      tags: ['React', 'D3.js', 'Redux', 'REST API'],
      link: '#',
      github: '#'
    }
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-slate-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-950 rounded-lg overflow-hidden border border-slate-800 hover:border-blue-500 transition group">
              <div className="h-48 bg-gradient-to-br from-blue-600/20 to-purple-600/20 flex items-center justify-center text-6xl">
                {project.image}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">{project.title}</h3>
                <p className="text-slate-400 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-slate-800 text-blue-400 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.link} className="text-blue-400 hover:text-blue-300 transition text-sm">
                    Live Demo →
                  </a>
                  <a href={project.github} className="text-slate-400 hover:text-slate-300 transition text-sm">
                    GitHub →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
