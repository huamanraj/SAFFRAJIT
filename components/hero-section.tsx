"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useLanguage } from "./language-provider"
import Image from "next/image"

export function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])

  const { t } = useLanguage()

  const whatsappNumber = "919876543210"
  const whatsappMessage = encodeURIComponent("Hello! I would like to order from SAFFRAJIT.")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=1920&q=80"
          alt="Saffron flower background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/85 dark:bg-background/90" />
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] z-[1]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Floating Elements */}
      <motion.div
        style={{ y, opacity }}
        className="absolute top-32 right-[15%] w-24 h-24 rounded-full bg-primary/10 blur-2xl z-[1]"
      />
      <motion.div
        style={{ y: useTransform(y, (v) => v * 0.5) }}
        className="absolute bottom-32 left-[10%] w-32 h-32 rounded-full bg-accent/10 blur-3xl z-[1]"
      />

      <motion.div style={{ opacity, scale }} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Logo - Added ring and shadow for premium feel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-accent/50 rounded-full blur-md opacity-75" />
            <Image
              src="/logo.png"
              alt="SAFFRAJIT"
              width={140}
              height={140}
              className="relative mx-auto rounded-full shadow-2xl ring-4 ring-background"
              priority
            />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-sm md:text-base font-medium tracking-[0.3em] uppercase text-primary mb-6"
        >
          {t("hero.tagline")}
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-foreground leading-[1.1] mb-8 text-balance"
        >
          <span className="block">SAFFRAJIT</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed mb-12 text-pretty"
        >
          {t("hero.subtitle")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 px-8 py-4 bg-foreground text-background rounded-full text-base font-medium hover:bg-foreground/90 transition-colors"
          >
            {t("hero.cta")}
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </motion.a>

          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-2 px-8 py-4 border-2 border-foreground/20 text-foreground rounded-full text-base font-medium hover:border-foreground/40 transition-colors"
          >
            {t("hero.cta2")}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </motion.a>
        </motion.div>

       
        
      </motion.div>
    </section>
  )
}
