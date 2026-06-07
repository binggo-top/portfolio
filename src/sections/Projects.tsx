import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Github, ExternalLink, Star, GitFork } from 'lucide-react'

const projects = [
  {
    title: 'AI Chat Assistant',
    description:
      'A production-ready LLM chatbot with RAG capabilities, streaming responses, and multi-modal support. Built with LangChain, FastAPI, and Next.js.',
    tags: ['LangChain', 'FastAPI', 'Next.js', 'Pinecone', 'OpenAI'],
    github: 'https://github.com',
    demo: 'https://example.com',
    stars: 342,
    forks: 67,
    highlight: true,
    image: '🤖',
    gradient: 'from-blue-500/20 to-cyan-500/20',
    border: 'border-blue-400/20',
  },
  {
    title: 'Neural Image Enhancer',
    description:
      'Super-resolution model using ESRGAN for 4x image upscaling. Deployed as a web service with GPU acceleration on AWS.',
    tags: ['PyTorch', 'ESRGAN', 'FastAPI', 'AWS EC2', 'Docker'],
    github: 'https://github.com',
    demo: 'https://example.com',
    stars: 218,
    forks: 43,
    highlight: false,
    image: '🎨',
    gradient: 'from-violet-500/20 to-purple-500/20',
    border: 'border-violet-400/20',
  },
  {
    title: 'Real-time Analytics Dashboard',
    description:
      'Full-stack dashboard with real-time data streaming, interactive charts, and AI-powered anomaly detection.',
    tags: ['React', 'TypeScript', 'WebSocket', 'ClickHouse', 'Redis'],
    github: 'https://github.com',
    demo: 'https://example.com',
    stars: 156,
    forks: 29,
    highlight: false,
    image: '📊',
    gradient: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-400/20',
  },
  {
    title: 'Code Review Bot',
    description:
      'GitHub bot powered by GPT-4 that automatically reviews PRs, suggests improvements, and checks for security vulnerabilities.',
    tags: ['Python', 'GitHub API', 'GPT-4', 'GitHub Actions'],
    github: 'https://github.com',
    demo: null,
    stars: 89,
    forks: 15,
    highlight: false,
    image: '🔍',
    gradient: 'from-orange-500/20 to-amber-500/20',
    border: 'border-orange-400/20',
  },
  {
    title: 'MLOps Pipeline',
    description:
      'End-to-end ML pipeline with automated training, evaluation, A/B testing, and deployment. Supports any scikit-learn or PyTorch model.',
    tags: ['Python', 'MLflow', 'Airflow', 'Docker', 'Kubernetes'],
    github: 'https://github.com',
    demo: null,
    stars: 124,
    forks: 31,
    highlight: false,
    image: '⚙️',
    gradient: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-400/20',
  },
  {
    title: 'Open Source RAG Framework',
    description:
      'Lightweight Python framework for building RAG applications with support for multiple vector databases and LLM providers.',
    tags: ['Python', 'Vector DB', 'LLM', 'Open Source'],
    github: 'https://github.com',
    demo: 'https://example.com',
    stars: 673,
    forks: 112,
    highlight: false,
    image: '🚀',
    gradient: 'from-sky-500/20 to-blue-500/20',
    border: 'border-sky-400/20',
  },
]

export default function Projects() {
  const [visible, setVisible] = useState(false)
  const [filter, setFilter] = useState('All')
  const ref = useRef<HTMLDivElement>(null)

  const allTags = ['All', 'AI/ML', 'Frontend', 'Backend', 'Open Source']

  const filtered = filter === 'All' ? projects : projects.filter(p =>
    p.tags.some(t => {
      if (filter === 'AI/ML') return ['LangChain', 'PyTorch', 'GPT-4', 'MLflow', 'ESRGAN', 'OpenAI'].includes(t)
      if (filter === 'Frontend') return ['React', 'Next.js', 'TypeScript'].includes(t)
      if (filter === 'Backend') return ['FastAPI', 'Python', 'Docker', 'Kubernetes'].includes(t)
      if (filter === 'Open Source') return p.stars > 200
      return true
    })
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="section-padding bg-background">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">Portfolio</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Things I've built, contributed to, or am currently working on.
          </p>
        </div>

        {/* Filter tabs */}
        <div className={`flex flex-wrap justify-center gap-2 mb-10 transition-all duration-700 delay-200 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                filter === tag
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, idx) => (
            <Card
              key={project.title}
              className={`group relative overflow-hidden bg-gradient-to-br ${project.gradient} border ${project.border} hover:scale-[1.02] transition-all duration-300 ${
                project.highlight ? 'md:col-span-2 lg:col-span-1' : ''
              } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {project.highlight && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-primary text-primary-foreground text-xs">Featured</Badge>
                </div>
              )}

              <div className="p-6">
                {/* Icon */}
                <div className="text-4xl mb-4">{project.image}</div>

                {/* Title */}
                <h3 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.slice(0, 4).map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs py-0.5">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Footer: stats + links */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-400" />
                      {project.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {project.forks}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-md hover:bg-foreground/10 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-md hover:bg-foreground/10 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <Button variant="outline" size="lg" className="gap-2" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="w-4 h-4" />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
