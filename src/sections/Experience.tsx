import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Building2, Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    company: 'AI Tech Startup',
    role: 'Senior AI Engineer',
    period: '2023 – Present',
    location: 'Remote',
    type: 'Full-time',
    description:
      'Lead the development of LLM-powered products. Architected RAG pipelines serving 100K+ daily users. Built internal MLOps infrastructure reducing model deployment time by 60%.',
    achievements: [
      'Reduced inference latency by 40% through model quantization and caching',
      'Built multi-agent orchestration system for automated customer support',
      'Led team of 4 engineers; mentored 2 junior developers',
    ],
    tech: ['LangChain', 'PyTorch', 'FastAPI', 'Redis', 'AWS'],
    color: 'border-l-blue-500',
    dot: 'bg-blue-500',
  },
  {
    company: 'Data Science Consultancy',
    role: 'ML Engineer',
    period: '2022 – 2023',
    location: 'Shanghai, China',
    type: 'Full-time',
    description:
      'Delivered ML solutions for 8 enterprise clients in finance and e-commerce sectors. Specialized in time-series forecasting and recommendation systems.',
    achievements: [
      'Improved demand forecasting accuracy by 25% for a retail client',
      'Built real-time recommendation engine handling 500K events/sec',
      'Automated data pipelines saving 40+ engineer-hours per week',
    ],
    tech: ['Python', 'Spark', 'Airflow', 'TensorFlow', 'PostgreSQL'],
    color: 'border-l-violet-500',
    dot: 'bg-violet-500',
  },
  {
    company: 'Open Source Projects',
    role: 'Core Contributor',
    period: '2021 – Present',
    location: 'Global',
    type: 'Open Source',
    description:
      'Active contributor to multiple ML and web development open source projects. Contributed to LangChain, Hugging Face datasets, and several React component libraries.',
    achievements: [
      '500+ GitHub stars on personal projects',
      '50+ merged PRs across major open source repos',
      'Speaker at 2 local developer meetups',
    ],
    tech: ['Python', 'TypeScript', 'Rust', 'GitHub Actions'],
    color: 'border-l-emerald-500',
    dot: 'bg-emerald-500',
  },
  {
    company: 'University Research Lab',
    role: 'Research Assistant',
    period: '2020 – 2022',
    location: 'Beijing, China',
    type: 'Part-time',
    description:
      'Conducted research on natural language processing and knowledge graph construction. Co-authored 2 papers on entity extraction and relation classification.',
    achievements: [
      '2 published papers in peer-reviewed conferences',
      'Developed state-of-the-art NER model for biomedical text',
      'Maintained research codebase used by 10+ researchers',
    ],
    tech: ['Python', 'BERT', 'spaCy', 'Neo4j', 'LaTeX'],
    color: 'border-l-orange-500',
    dot: 'bg-orange-500',
  },
]

const education = [
  {
    school: 'Top University',
    degree: "Master's in Computer Science",
    period: '2020 – 2022',
    focus: 'Specialization: AI & Machine Learning',
  },
  {
    school: 'University',
    degree: "Bachelor's in Software Engineering",
    period: '2016 – 2020',
    focus: 'GPA: 3.8/4.0 · Dean\'s List',
  },
]

export default function Experience() {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div ref={ref} className="max-w-5xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">Career</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey in AI and software engineering.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Timeline */}
          <div className="lg:col-span-2 space-y-6">
            {experiences.map((exp, idx) => (
              <Card
                key={exp.company}
                className={`p-6 border-l-4 ${exp.color} hover:shadow-md transition-all duration-700 ${
                  visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
                }`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-bold text-lg text-foreground">{exp.role}</h3>
                    <div className="flex items-center gap-1.5 text-primary font-medium mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant="outline" className="text-xs gap-1">
                      <Calendar className="w-3 h-3" />
                      {exp.period}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {exp.description}
                </p>

                <ul className="space-y-1 mb-4">
                  {exp.achievements.map((a) => (
                    <li key={a} className="flex items-start gap-2 text-sm text-foreground">
                      <span className={`w-1.5 h-1.5 rounded-full ${exp.dot} mt-1.5 flex-shrink-0`} />
                      {a}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <Badge key={t} variant="secondary" className="text-xs py-0.5">{t}</Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Sidebar: Education + Certifications */}
          <div className="space-y-6">
            <Card
              className={`p-6 transition-all duration-700 delay-300 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            >
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                🎓 Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.degree} className="border-l-2 border-primary/30 pl-4">
                    <p className="font-semibold text-sm text-foreground">{edu.degree}</p>
                    <p className="text-primary text-sm">{edu.school}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{edu.period}</p>
                    <p className="text-xs text-muted-foreground">{edu.focus}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card
              className={`p-6 transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            >
              <h3 className="font-bold text-lg mb-4">🏅 Certifications</h3>
              <div className="space-y-3">
                {[
                  { name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023' },
                  { name: 'Deep Learning Specialization', issuer: 'deeplearning.ai', year: '2022' },
                  { name: 'TensorFlow Developer', issuer: 'Google', year: '2022' },
                  { name: 'Kubernetes CKA', issuer: 'CNCF', year: '2023' },
                ].map((cert) => (
                  <div key={cert.name} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{cert.name}</p>
                      <p className="text-xs text-muted-foreground">{cert.issuer} · {cert.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card
              className={`p-6 transition-all duration-700 delay-500 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            >
              <h3 className="font-bold text-lg mb-4">🌐 Languages</h3>
              <div className="space-y-2">
                {[
                  { lang: 'Chinese', level: 'Native', pct: 100 },
                  { lang: 'English', level: 'Professional', pct: 85 },
                  { lang: 'Japanese', level: 'Basic', pct: 30 },
                ].map((l) => (
                  <div key={l.lang}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{l.lang}</span>
                      <span className="text-muted-foreground">{l.level}</span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-blue-400 transition-all duration-1000"
                        style={{ width: visible ? `${l.pct}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
