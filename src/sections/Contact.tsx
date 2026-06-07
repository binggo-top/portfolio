import { useEffect, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Github, Linkedin, Twitter, MapPin, Send, CheckCircle } from 'lucide-react'

const contacts = [
  { icon: Mail, label: 'Email', value: 'bing@example.com', href: 'mailto:bing@example.com', color: 'text-blue-400' },
  { icon: Github, label: 'GitHub', value: 'github.com/bing', href: 'https://github.com', color: 'text-slate-400' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/bing', href: 'https://linkedin.com', color: 'text-blue-500' },
  { icon: Twitter, label: 'Twitter', value: '@bing_dev', href: 'https://twitter.com', color: 'text-sky-400' },
]

export default function Contact() {
  const [visible, setVisible] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, integrate with a form service like Formspree, EmailJS, etc.
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding bg-background">
      <div ref={ref} className="max-w-5xl mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Badge variant="outline" className="mb-4 px-4 py-1 text-primary border-primary/30">Say Hello</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Whether it's a project, an opportunity, or just a hello — my inbox is always open.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Left: Info */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
          >
            <div>
              <h3 className="text-xl font-semibold mb-2">Let's build something together</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm currently open to full-time roles, freelance projects, and interesting collaborations.
                If you have an idea you'd like to explore, let's talk!
              </p>
            </div>

            {/* Location */}
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Location</p>
                <p className="text-sm">China · Open to remote worldwide</p>
              </div>
            </div>

            {/* Contact links */}
            <div className="space-y-3">
              {contacts.map(({ icon: Icon, label, value, href, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <Icon className={`w-4 h-4 ${color}`} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{label}</p>
                    <p className="text-sm font-medium group-hover:text-primary transition-colors">{value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Response time note */}
            <Card className="p-4 bg-primary/5 border-primary/20">
              <p className="text-sm text-muted-foreground">
                ⚡ I typically respond within <strong className="text-foreground">24–48 hours</strong>.
                For urgent matters, reach out via email directly.
              </p>
            </Card>
          </div>

          {/* Right: Form */}
          <div
            className={`transition-all duration-700 delay-400 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
          >
            <Card className="p-6">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-12 gap-4">
                  <CheckCircle className="w-12 h-12 text-green-500" />
                  <h3 className="text-xl font-semibold">Message Sent!</h3>
                  <p className="text-muted-foreground text-center text-sm">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium">Name</label>
                      <Input
                        placeholder="Your name"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-sm font-medium">Email</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Subject</label>
                    <Input
                      placeholder="What's this about?"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium">Message</label>
                    <Textarea
                      placeholder="Tell me about your project or idea..."
                      rows={5}
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full gap-2" size="lg">
                    <Send className="w-4 h-4" />
                    Send Message
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Tip: Connect this form to{' '}
                    <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      Formspree
                    </a>{' '}
                    or{' '}
                    <a href="https://emailjs.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      EmailJS
                    </a>{' '}
                    to receive real emails.
                  </p>
                </form>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
