// components/About.tsx
export default function About() {
    const skills = [
        { name: 'React/Next.js', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Python', level: 75 },
        { name: 'SQL/MongoDB', level: 80 },
    ]

    return (
        <section id="about" className="py-20 px-4 bg-slate-900">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-4xl font-bold text-white mb-12 text-center">About Me</h2>
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <p className="text-slate-300 text-lg leading-relaxed mb-6">
                            I'm a passionate web developer who loves creating beautiful and functional digital experiences.
                            With over 1 years of experience in Full Stack development, I specialize in building modern web applications.
                        </p>
                        <p className="text-slate-300 text-lg leading-relaxed">
                            I'm proficient in modern JavaScript frameworks and have a keen interest in learning new technologies
                            to solve complex problems efficiently.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-white mb-6">Skills</h3>
                        <div className="space-y-4">
                            {skills.map((skill) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between mb-2">
                                        <span className="text-slate-300">{skill.name}</span>
                                        <span className="text-blue-400">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-slate-800 rounded-full h-2">
                                        <div
                                            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
