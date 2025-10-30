import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { CheckCircle } from "lucide-react"

export default function AboutPage() {
  const values = [
    { title: "Inovasi", description: "Selalu mencari solusi terbaru dan terdepan" },
    { title: "Kualitas", description: "Standar kualitas internasional dalam setiap proyek" },
    { title: "Integritas", description: "Transparansi dan kejujuran dalam setiap interaksi" },
    { title: "Kolaborasi", description: "Bekerja sama erat dengan klien untuk hasil optimal" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Tentang PT Gawai Mutu Digital</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Kami adalah perusahaan teknologi digital yang berdedikasi untuk memberikan solusi inovatif dan berkualitas
              tinggi
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Perjalanan Kami</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                PT Gawai Mutu Digital didirikan dengan visi untuk membawa transformasi digital ke setiap bisnis di
                Indonesia. Kami percaya bahwa teknologi yang tepat dapat membuka peluang tak terbatas.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Sejak awal, kami berkomitmen untuk memberikan solusi yang tidak hanya memenuhi kebutuhan klien, tetapi
                juga melampaui ekspektasi mereka. Dengan tim yang berpengalaman dan berdedikasi, kami telah membantu
                ratusan perusahaan mencapai tujuan digital mereka.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Hari ini, kami terus berinovasi dan berkembang untuk menjadi mitra terpercaya dalam perjalanan digital
                bisnis Anda.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-2">500+</div>
                <p className="text-muted-foreground">Proyek Selesai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-background p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Visi Kami</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menjadi pemimpin industri dalam solusi digital yang memberdayakan bisnis untuk mencapai potensi penuh
                mereka melalui teknologi inovatif dan layanan berkualitas tinggi.
              </p>
            </div>
            <div className="bg-background p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-4">Misi Kami</h3>
              <p className="text-muted-foreground leading-relaxed">
                Menyediakan solusi digital yang inovatif, terjangkau, dan berkelanjutan untuk membantu bisnis dari semua
                ukuran bertransformasi dan berkembang di era digital.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Nilai-Nilai Kami</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  <CheckCircle className="text-primary" size={40} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
