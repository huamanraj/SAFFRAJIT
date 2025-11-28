"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Globe, Truck, Store, PackageCheck } from "lucide-react"
import { useLanguage } from "./language-provider"
import Image from "next/image"

const deliveryFeatures = [
  { icon: Globe, key: "delivery.worldwide", emoji: "🌎" },
  { icon: Truck, key: "delivery.india", emoji: "🇮🇳" },
  { icon: Store, key: "delivery.offline", emoji: "🏪" },
  { icon: PackageCheck, key: "delivery.bulk", emoji: "📦" },
]

export function DeliverySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section className="py-32 bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1920&q=80"
          alt="World map background"
          fill
          className="object-cover opacity-10"
        />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 z-[1]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">{t("delivery.label")}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-balance">{t("delivery.title")}</h2>
          <p className="max-w-xl mx-auto text-lg text-background/70">{t("delivery.subtitle")}</p>
        </motion.div>

        {/* Features */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {deliveryFeatures.map((feature, index) => (
            <motion.div
              key={feature.key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 bg-background/5 backdrop-blur-sm rounded-2xl border border-background/10 hover:bg-background/10 transition-all duration-300 text-center"
            >
              <div className="text-4xl mb-4">{feature.emoji}</div>
              <feature.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
              <p className="text-base font-medium">{t(feature.key)}</p>
            </motion.div>
          ))}
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-xl md:text-2xl font-medium text-center text-background/80"
        >
          {t("delivery.tagline")}
        </motion.p>
      </div>
    </section>
  )
}
