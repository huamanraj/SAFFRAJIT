"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Leaf, FlaskConical, Shield, Package } from "lucide-react"
import { useLanguage } from "./language-provider"
import Image from "next/image"

const features = [
  {
    icon: Leaf,
    titleKey: "about.sourcing",
    descKey: "about.sourcing.desc",
  },
  {
    icon: FlaskConical,
    titleKey: "about.tested",
    descKey: "about.tested.desc",
  },
  {
    icon: Shield,
    titleKey: "about.pure",
    descKey: "about.pure.desc",
  },
  {
    icon: Package,
    titleKey: "about.packaging",
    descKey: "about.packaging.desc",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="about" className="py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">{t("about.label")}</p>
            <h2 className="text-4xl md:text-5xl font-semibold text-foreground mb-8 text-balance leading-tight">
              {t("about.title")}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-12">{t("about.desc")}</p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/20 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-1">{t(feature.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(feature.descKey)}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual - Added premium saffron field image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80"
                alt="Saffron strands premium quality"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 p-6 bg-card rounded-2xl shadow-2xl border border-border"
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">100%</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{t("about.pureNatural")}</p>
                  <p className="text-sm text-muted-foreground">{t("about.labVerified")}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -top-4 -right-4 p-4 bg-card rounded-xl shadow-xl border border-border"
            >
              <p className="text-sm font-medium text-primary">Since 2020</p>
              <p className="text-xs text-muted-foreground">Trusted Worldwide</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
