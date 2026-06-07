import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'

const skillCategories = [
  {
    category: 'AI / Machine Learning',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'PyTorch / TensorFlow', level: 88 },
      { name: 'LLM & LangChain', level: 92 },
      { name: 'RAG & Vector DBs', level: 85 },
      { name: 'MLOps & Model Deploy', level: 80 },
      { name: 'Computer Vision', level: 75 },
    ],
  },
  {
    category: 'Frontend',
    color: 'from-violet-500 to-purple-500',
    skills: [
      { name: 'React / Next.js', level: 90 },
      { name: 'TypeScript', level: 87 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Vue.js', level: 72 },
      { name: 'WebGL / Three.js', level: 60 },
    ],
  },
  {
    category: 'Backend & Infrastructure',
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'FastAPI / Django', level: 88 },
      { name: 'PostgreSQL / Redis', level: 82 },
      { name: 'Docker / Kubernetes', level: 78 },
      { name: 'AWS / GCP', level: 75 },
      { name: 'Rust / Go', level: 65 },
    ],
  },
]

const tools = [
  'Git', 'GitHub Actions', 'Jupyter', 'VS Code', 'Figma',
  'Weights & Biases', 'Hugging Face', 'Pinecone', 'Supabase', 'Vercel',
  'Linux', 'Nginx', 'Terraform', 'Grafana', 'Prometheus',
]

export default function Skills() {
  const [visible, setVisible] = useState(false)
  const [animated, setAnimated] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          setTimeout(() => setAnimated(true), 300)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">My Toolkit</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((cat, catIdx) => (
            <Card
              key={cat.category}
              className={`p-6 bg-card border-border hover:border-primary/30 transition-all duration-700 ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${catIdx * 150}ms` }}
            >
              {/* Category header */}
              <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${cat.color} text-white text-sm font-medium mb-6`}>
                {cat.category}
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill, skillIdx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-foreground font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color} skill-bar`}
                        style={{
                          width: animated ? `${skill.level}%` : '0%',
                          transitionDelay: `${catIdx * 150 + skillIdx * 80}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Tools & other tech */}
        <div className={`text-center transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-muted-foreground mb-4 font-medium">Tools & Platforms</p>
          <div className="flex flex-wrap justify-center gap-2">
            {tools.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="px-3 py-1.5 hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all cursor-default"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
