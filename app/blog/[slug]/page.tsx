"use client"

import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import { Calendar, User, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface BlogPost {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  featured_image: string
  author: {
    id: number
    name: string
    position: string
  }
  category: string
  tags: string[]
  published_at: string
}

export default function BlogDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/blog/${slug}`)
        const data = await response.json()
        if (data.success) {
          setPost(data.data)
        }
      } catch (error) {
        console.error("Error fetching blog post:", error)
        // Fallback data untuk development
        setPost({
          id: 1,
          title: "Panduan Transformasi Digital untuk UKM",
          slug: "panduan-transformasi-digital-untuk-ukm",
          content: `
            <h2>Pengenalan Transformasi Digital</h2>
            <p>Transformasi digital adalah proses mengintegrasikan teknologi digital ke dalam semua aspek bisnis Anda. Ini bukan hanya tentang teknologi, tetapi juga tentang mengubah cara Anda berbisnis.</p>
            
            <h2>Mengapa Transformasi Digital Penting?</h2>
            <p>Di era digital ini, bisnis yang tidak bertransformasi akan tertinggal. Transformasi digital membantu Anda:</p>
            <ul>
              <li>Meningkatkan efisiensi operasional</li>
              <li>Memberikan pengalaman pelanggan yang lebih baik</li>
              <li>Membuka peluang bisnis baru</li>
              <li>Meningkatkan daya saing</li>
            </ul>
            
            <h2>Langkah-Langkah Transformasi Digital</h2>
            <p>Berikut adalah langkah-langkah praktis untuk mentransformasi bisnis Anda:</p>
            <ol>
              <li><strong>Assess Current State:</strong> Evaluasi kondisi digital bisnis Anda saat ini</li>
              <li><strong>Define Goals:</strong> Tentukan tujuan transformasi digital Anda</li>
              <li><strong>Create Strategy:</strong> Buat strategi yang jelas dan terukur</li>
              <li><strong>Implement Solutions:</strong> Implementasikan solusi digital yang sesuai</li>
              <li><strong>Monitor & Optimize:</strong> Pantau dan optimalkan hasil</li>
            </ol>
            
            <h2>Kesimpulan</h2>
            <p>Transformasi digital adalah investasi jangka panjang yang akan membawa bisnis Anda ke level berikutnya. Mulai dari sekarang dan jangan tertinggal!</p>
          `,
          excerpt:
            "Transformasi digital bukan lagi pilihan, tetapi kebutuhan. Pelajari langkah-langkah praktis untuk mentransformasi bisnis UKM Anda.",
          featured_image: "/digital-transformation-guide.jpg",
          author: { id: 1, name: "Ahmad Wijaya", position: "Backend Developer" },
          category: "digital-transformation",
          tags: ["digital", "transformasi", "ukm"],
          published_at: "2024-01-15T10:30:00Z",
        })
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
  }, [slug])

  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="py-20 text-center">
          <p className="text-muted-foreground">Memuat artikel...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!post) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="py-20 text-center">
          <p className="text-muted-foreground">Artikel tidak ditemukan.</p>
        </div>
        <Footer />
      </main>
    )
  }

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

      {/* Back Button */}
      <div className="border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/blog" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft size={20} />
            <span>Kembali ke Blog</span>
          </Link>
        </div>
      </div>

      {/* Featured Image */}
      <div className="h-96 overflow-hidden bg-muted">
        <img src={post.featured_image || "/placeholder.svg"} alt={post.title} className="w-full h-full object-cover" />
      </div>

      {/* Article Content */}
      <article className="py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                {post.category.replace("-", " ")}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{post.title}</h1>

            {/* Meta Information */}
            <div className="flex flex-col md:flex-row md:items-center gap-4 text-muted-foreground border-t border-b border-border py-4">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                <span>{formatDate(post.published_at)}</span>
              </div>
              <div className="flex items-center gap-2">
                <User size={18} />
                <div>
                  <p className="font-medium text-foreground">{post.author.name}</p>
                  <p className="text-sm">{post.author.position}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <div
              className="text-muted-foreground leading-relaxed space-y-4"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Tags */}
          <div className="border-t border-border pt-8">
            <p className="text-sm font-semibold text-foreground mb-3">Tags:</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
