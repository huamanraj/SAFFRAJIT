"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle2, Quote } from "lucide-react"
import { useLanguage } from "./language-provider"

const features = [
  { key: "why.authentic", label: "The Power of Purity" },
  { key: "why.sourcing", label: "Trusted Sourcing" },
  { key: "why.quality", label: "Lab Tested Quality" },
  { key: "why.premium", label: "Premium Experience" },
  { key: "why.pricing", label: "Honest Pricing" },
]

export function WhySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="why" className="py-32 bg-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">Our Promise</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 text-balance">
            {t("why.title")}
          </h2>
        </motion.div>

        {/* Features List */}
        <div className="max-w-3xl mx-auto mb-20">
          <div className="space-y-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group flex items-center gap-6 p-6 bg-card rounded-2xl border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <CheckCircle2 className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">{feature.label}</p>
                  <p className="text-lg font-semibold text-foreground">{t(feature.key)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <Quote className="w-12 h-12 text-primary/30 mx-auto mb-6" />
          <blockquote className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed mb-6 text-balance italic">
            {t("why.belief")}
          </blockquote>
          <div className="w-16 h-1 bg-primary/30 mx-auto rounded-full" />
        </motion.div>
      </div>
    </section>
  )
}
