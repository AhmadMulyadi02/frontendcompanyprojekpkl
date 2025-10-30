"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Calendar, User, ArrowRight } from "lucide-react"

interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  featured_image: string
  author: {
    id: number
    name: string
  }
  category: string
  tags: string[]
  published_at: string
}

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("all")

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog?published=true`)
        const data = await response.json()
        if (data.success) {
          setPosts(data.data)
        }
      } catch (error) {
        console.error("Error fetching blog posts:", error)
        // Fallback data untuk development
        setPosts([
          {
            id: 1,
            title: "Panduan Transformasi Digital untuk UKM",
            slug: "panduan-transformasi-digital-untuk-ukm",
            excerpt:
              "Transformasi digital bukan lagi pilihan, tetapi kebutuhan. Pelajari langkah-langkah praktis untuk mentransformasi bisnis UKM Anda.",
            featured_image: "/digital-transformation-guide.jpg",
            author: { id: 1, name: "Ahmad Wijaya" },
            category: "digital-transformation",
            tags: ["digital", "transformasi", "ukm"],
            published_at: "2024-01-15T10:30:00Z",
          },
          {
            id: 2,
            title: "Best Practices dalam Web Development 2024",
            slug: "best-practices-web-development-2024",
            excerpt:
              "Temukan best practices terbaru dalam web development yang akan meningkatkan kualitas aplikasi Anda.",
            featured_image: "/web-development-best-practices.jpg",
            author: { id: 2, name: "Dita Kusuma" },
            category: "development",
            tags: ["web", "development", "best-practices"],
            published_at: "2024-01-10T14:20:00Z",
          },
          {
            id: 3,
            title: "Keamanan Data: Strategi Perlindungan untuk Bisnis Online",
            slug: "keamanan-data-strategi-perlindungan",
            excerpt:
              "Keamanan data adalah prioritas utama. Pelajari strategi efektif untuk melindungi data bisnis Anda dari ancaman cyber.",
            featured_image: "/cybersecurity-data-protection.jpg",
            author: { id: 1, name: "Ahmad Wijaya" },
            category: "security",
            tags: ["security", "data", "cybersecurity"],
            published_at: "2024-01-05T09:15:00Z",
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [])

  const categories = ["all", "digital-transformation", "development", "security"]
  const filteredPosts = selectedCategory === "all" ? posts : posts.filter((post) => post.category === selectedCategory)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Blog & Artikel</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Artikel dan tips terbaru tentang transformasi digital dan teknologi
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {category === "all" ? "Semua" : category.replace("-", " ").toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Memuat artikel...</p>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Tidak ada artikel dalam kategori ini.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group cursor-pointer h-full flex flex-col">
                    {/* Featured Image */}
                    <div className="relative h-48 overflow-hidden bg-muted">
                      <img
                        src={post.featured_image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                          {post.category.replace("-", " ")}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>

                      {/* Meta */}
                      <div className="space-y-3 pt-4 border-t border-border">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar size={14} />
                          <span>{formatDate(post.published_at)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <User size={14} />
                          <span>{post.author.name}</span>
                        </div>
                        <div className="flex gap-2 flex-wrap pt-2">
                          {post.tags.map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-muted text-xs text-muted-foreground rounded">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Read More */}
                      <div className="flex items-center gap-2 text-primary font-medium mt-4 group-hover:gap-3 transition-all">
                        <span>Baca Selengkapnya</span>
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
