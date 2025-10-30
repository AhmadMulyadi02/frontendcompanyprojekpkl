import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { Code, Smartphone, BarChart3, Zap, Palette, Shield } from "lucide-react"

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Aplikasi web modern dan responsif dengan teknologi terkini",
    features: [
      "Frontend Development (React, Vue, Angular)",
      "Backend Development (Node.js, Python, PHP)",
      "Full Stack Development",
      "Progressive Web Apps (PWA)",
      "E-commerce Solutions",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Aplikasi mobile native dan cross-platform untuk semua platform",
    features: [
      "iOS Development (Swift)",
      "Android Development (Kotlin)",
      "Cross-platform (React Native, Flutter)",
      "App Store Optimization",
      "Mobile UI/UX Design",
    ],
  },
  {
    icon: BarChart3,
    title: "Data Analytics & BI",
    description: "Analisis data mendalam untuk insight bisnis yang actionable",
    features: [
      "Data Visualization",
      "Business Intelligence",
      "Predictive Analytics",
      "Data Warehouse Solutions",
      "Real-time Dashboards",
    ],
  },
  {
    icon: Zap,
    title: "Digital Transformation",
    description: "Strategi transformasi digital komprehensif untuk bisnis Anda",
    features: [
      "Digital Strategy Consulting",
      "Process Automation",
      "Cloud Migration",
      "Legacy System Modernization",
      "Change Management",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Desain antarmuka yang indah dan user experience yang optimal",
    features: [
      "User Research & Testing",
      "Wireframing & Prototyping",
      "Visual Design",
      "Design Systems",
      "Accessibility Compliance",
    ],
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Solusi keamanan digital untuk melindungi aset digital Anda",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Data Encryption",
      "Compliance Management",
      "Security Training",
    ],
  },
]

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Layanan Kami</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Rangkaian layanan digital komprehensif untuk mendukung pertumbuhan bisnis Anda
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <div
                  key={index}
                  className="bg-card rounded-xl border border-border p-8 hover:shadow-lg transition-all group"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={28} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{service.description}</p>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-foreground uppercase tracking-wide">Fitur Utama:</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Proses Kerja Kami</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Konsultasi", desc: "Memahami kebutuhan dan tujuan bisnis Anda" },
              { step: "2", title: "Perencanaan", desc: "Merancang strategi dan roadmap proyek" },
              { step: "3", title: "Eksekusi", desc: "Mengembangkan solusi dengan standar kualitas tinggi" },
              { step: "4", title: "Dukungan", desc: "Memberikan maintenance dan support berkelanjutan" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
