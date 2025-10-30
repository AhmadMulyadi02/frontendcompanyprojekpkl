"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Mail, Linkedin, Github, Twitter } from "lucide-react"
import { useEffect, useState } from "react"

interface TeamMember {
  id: number
  name: string
  position: string
  bio: string
  image_url: string
  email: string
  phone: string
  social_links: {
    linkedin?: string
    github?: string
    twitter?: string
  }
}

export default function TeamPage() {
  const [team, setTeam] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch team data from API
    const fetchTeam = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/team`)
        const data = await response.json()
        if (data.success) {
          setTeam(data.data)
        }
      } catch (error) {
        console.error("Error fetching team:", error)
        // Fallback data untuk development
        setTeam([
          {
            id: 1,
            name: "Ahmad Wijaya",
            position: "Backend Developer",
            bio: "Berpengalaman dalam Node.js, Express, dan database design. Ahli dalam membangun API yang scalable dan secure.",
            image_url: "/professional-man-backend-developer.jpg",
            email: "ahmad@gawaimutu.com",
            phone: "+62 812-345-6789",
            social_links: {
              linkedin: "https://linkedin.com",
              github: "https://github.com",
            },
          },
          {
            id: 2,
            name: "Dita Kusuma",
            position: "Frontend Developer",
            bio: "Expert dalam React, TypeScript, dan UI/UX Design. Passionate tentang menciptakan user experience yang optimal.",
            image_url: "/professional-woman-frontend-developer.jpg",
            email: "dita@gawaimutu.com",
            phone: "+62 812-345-6790",
            social_links: {
              linkedin: "https://linkedin.com",
              github: "https://github.com",
            },
          },
          {
            id: 3,
            name: "Budi Santoso",
            position: "Project Manager",
            bio: "Memimpin proyek dengan metodologi Agile. Fokus pada komunikasi yang jelas dan delivery yang tepat waktu.",
            image_url: "/professional-man-project-manager.jpg",
            email: "budi@gawaimutu.com",
            phone: "+62 812-345-6791",
            social_links: {
              linkedin: "https://linkedin.com",
            },
          },
          {
            id: 4,
            name: "Siti Nurhaliza",
            position: "UI/UX Designer",
            bio: "Desainer berpengalaman dengan passion untuk menciptakan interface yang beautiful dan functional.",
            image_url: "/professional-woman-designer.jpg",
            email: "siti@gawaimutu.com",
            phone: "+62 812-345-6792",
            social_links: {
              linkedin: "https://linkedin.com",
              twitter: "https://twitter.com",
            },
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchTeam()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Tim Kami</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tim profesional yang berdedikasi untuk memberikan solusi digital terbaik
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Memuat data tim...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group"
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden bg-muted">
                    <img
                      src={member.image_url || "/placeholder.svg"}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">{member.position}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{member.bio}</p>

                    {/* Social Links */}
                    <div className="flex gap-3 pt-4 border-t border-border">
                      <a
                        href={`mailto:${member.email}`}
                        className="text-muted-foreground hover:text-primary transition-colors"
                        title="Email"
                      >
                        <Mail size={18} />
                      </a>
                      {member.social_links.linkedin && (
                        <a
                          href={member.social_links.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="LinkedIn"
                        >
                          <Linkedin size={18} />
                        </a>
                      )}
                      {member.social_links.github && (
                        <a
                          href={member.social_links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="GitHub"
                        >
                          <Github size={18} />
                        </a>
                      )}
                      {member.social_links.twitter && (
                        <a
                          href={member.social_links.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-primary transition-colors"
                          title="Twitter"
                        >
                          <Twitter size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
