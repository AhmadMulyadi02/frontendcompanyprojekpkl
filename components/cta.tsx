import Link from "next/link"

export default function CTA() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-r from-primary to-accent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
          Siap Mentransformasi Bisnis Anda?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed">
          Hubungi tim kami hari ini untuk konsultasi gratis dan temukan solusi digital yang tepat untuk bisnis Anda
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors"
        >
          Hubungi Kami Sekarang
        </Link>
      </div>
    </section>
  )
}
