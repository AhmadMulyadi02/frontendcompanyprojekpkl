import Link from "next/link"
import { Code, Smartphone, BarChart3, Zap } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Aplikasi web modern dan responsif dengan teknologi terkini",
  },
  {
    icon: Smartphone,
    title: "Mobile App",
    description: "Aplikasi mobile native dan cross-platform untuk semua platform",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Analisis data mendalam untuk insight bisnis yang actionable",
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Strategi transformasi digital komprehensif untuk bisnis Anda",
  },
]

export default function Services() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Layanan Kami</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Rangkaian layanan digital komprehensif untuk mendukung pertumbuhan bisnis Anda
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="p-8 bg-card rounded-xl border border-border hover:shadow-lg transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Lihat Semua Layanan
          </Link>
        </div>
      </div>
    </section>
  )
}
