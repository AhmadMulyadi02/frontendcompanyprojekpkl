import { Zap, Shield, TrendingUp, Users } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Solusi Cepat",
    description: "Implementasi yang efisien dan tepat waktu untuk kebutuhan bisnis Anda",
  },
  {
    icon: Shield,
    title: "Keamanan Terjamin",
    description: "Sistem keamanan berlapis untuk melindungi data bisnis Anda",
  },
  {
    icon: TrendingUp,
    title: "Pertumbuhan Terukur",
    description: "Strategi digital yang terbukti meningkatkan ROI bisnis",
  },
  {
    icon: Users,
    title: "Tim Profesional",
    description: "Didukung oleh tim ahli berpengalaman di bidang digital",
  },
]

export default function Features() {
  return (
    <section className="py-20 md:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Mengapa Memilih Kami?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Kami berkomitmen memberikan solusi digital terbaik dengan standar kualitas internasional
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 bg-background rounded-xl border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="text-primary" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
