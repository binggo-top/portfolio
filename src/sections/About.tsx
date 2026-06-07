import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { MapPin, Coffee, Brain, Zap, Heart } from 'lucide-react'

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Built' },
  { value: '5', label: 'AI Models Deployed' },
  { value: '∞', label: 'Coffees Consumed' },
]

const facts = [
  { icon: Brain, text: 'Deep Learning & LLM enthusiast' },
  { icon: Zap, text: 'Love building fast, scalable systems' },
  { icon: Coffee, text: 'Fuel: coffee + curiosity' },
  { icon: Heart, text: 'Open source contributor' },
]

export default function About() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-padding bg-background">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">About Me</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A builder at heart, obsessed with the intersection of AI and great user experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Avatar + stats */}
          <div
            className={`transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            {/* Avatar placeholder */}
            <div className="relative mx-auto w-64 h-64 mb-8">
              <div className="w-64 h-64 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-8xl font-bold shadow-2xl">
                B
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-green-400 border-2 border-background animate-pulse" />
              <div className="absolute -bottom-3 -left-3 w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-xs text-blue-400">
                AI
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <Card key={stat.label} className="p-4 text-center bg-muted/50 border-border hover:border-primary/30 transition-colors">
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>

          {/* Right: Text */}
          <div
            className={`space-y-6 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-primary" />
              <span>Based in China · Open to remote</span>
            </div>

            <p className="text-foreground leading-relaxed text-lg">
              I'm <strong className="text-primary">Bing</strong>, an AI Engineer and Full-Stack Developer with
              a passion for building intelligent systems that solve real-world problems.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My journey started with classical machine learning and has evolved into building production-grade
              LLM applications, RAG pipelines, and full-stack AI products. I believe great software is both
              technically sound and delightful to use.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              When I'm not training models or writing code, you'll find me reading research papers, contributing
              to open source, or exploring new frameworks and tools.
            </p>

            {/* Fun facts */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {facts.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['Python', 'TypeScript', 'Rust', 'Go', 'SQL'].map((lang) => (
                <Badge key={lang} className="bg-primary/10 text-primary border-primary/20">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
