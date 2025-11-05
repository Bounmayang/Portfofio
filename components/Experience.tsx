// components/Experience.tsx
export default function Experience() {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Company Ltd.',
      period: '2024 - Present',
      description: 'Developed and maintained large-scale web applications using React, Node.js, and AWS. Led a team of 5 developers.',
      skills: ['React', 'Node.js', 'AWS', 'Docker', 'PostgreSQL']
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency Co.',
      period: '2023 - 2024',
      description: 'Built responsive websites and applications for diverse clients across various industries.',
      skills: ['Vue.js', 'Tailwind', 'Figma', 'REST APIs']
    }
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-slate-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">Experience</h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="bg-slate-900 rounded-lg p-6 border border-slate-800 hover:border-blue-500 transition">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.title}</h3>
                  <p className="text-blue-400 text-lg">{exp.company}</p>
                </div>
                <span className="text-slate-400 mt-2 md:mt-0">{exp.period}</span>
              </div>
              <p className="text-slate-300 mb-4">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-slate-800 text-blue-400 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
