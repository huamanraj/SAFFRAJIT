"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import { useLanguage } from "./language-provider"
import { Skeleton } from "@/components/ui/skeleton"
import Image from "next/image"

interface Product {
  id: string
  nameKey: string
  originKey: string
  descKey: string
  benefits: string[]
  sizes: string[]
  image: string
}

const products: Product[] = [
  {
    id: "saffron",
    nameKey: "products.saffron.name",
    originKey: "products.saffron.origin",
    descKey: "products.saffron.desc",
    benefits: ["products.saffron.benefit1", "products.saffron.benefit2", "products.saffron.benefit3"],
    sizes: ["0.5g", "1g", "2g", "5g", "Bulk"],
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&q=80",
  },
  {
    id: "shilajit",
    nameKey: "products.shilajit.name",
    originKey: "products.shilajit.origin",
    descKey: "products.shilajit.desc",
    benefits: ["products.shilajit.benefit1", "products.shilajit.benefit2", "products.shilajit.benefit3"],
    sizes: ["10g", "20g", "30g", "50g"],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
]

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [selectedSize, setSelectedSize] = useState(product.sizes[1])
  const { t } = useLanguage()

  const whatsappNumber = "919876543210"
  const whatsappMessage = encodeURIComponent(
    `Hello! I would like to order ${t(product.nameKey)} (${selectedSize}) from SAFFRAJIT.`,
  )
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-primary/20 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
    >
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image Section - Left Side */}
        <div className="relative h-[400px] md:h-full overflow-hidden bg-muted">
          {!isImageLoaded && <Skeleton className="absolute inset-0 w-full h-full" />}
          <Image
            src={product.image || "/placeholder.svg"}
            alt={t(product.nameKey)}
            fill
            className={`object-cover transition-all duration-700 group-hover:scale-105 ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setIsImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-linear-to-t from-card/80 via-transparent to-transparent" />

          {/* Origin Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ delay: index * 0.2 + 0.4 }}
            className="absolute top-6 left-6 px-4 py-2 bg-background/90 backdrop-blur-sm rounded-full text-sm font-medium text-foreground"
          >
            {t(product.originKey)}
          </motion.div>
        </div>

        {/* Content Section - Right Side */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <h3 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">{t(product.nameKey)}</h3>
          <p className="text-muted-foreground leading-relaxed mb-8 text-lg">{t(product.descKey)}</p>

          {/* Benefits */}
          <div className="space-y-4 mb-8">
            {product.benefits.map((benefitKey, i) => (
              <motion.div
                key={benefitKey}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ delay: index * 0.2 + 0.5 + i * 0.1 }}
                className="flex items-start gap-3"
              >
                <div className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">{t(benefitKey)}</span>
              </motion.div>
            ))}
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{t("products.selectSize")}</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <motion.button
                  key={size}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedSize === size
                      ? "bg-foreground text-background"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  {size}
                </motion.button>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group/btn flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground rounded-2xl font-medium hover:bg-primary/90 transition-colors"
          >
            {t("products.orderWhatsApp")}
            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export function ProductsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const { t } = useLanguage()

  return (
    <section id="products" className="py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-primary mb-4">{t("products.collection")}</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6 text-balance">
            {t("products.title")}
          </h2>
          <p className="max-w-xl mx-auto text-lg text-muted-foreground">{t("products.subtitle")}</p>
        </motion.div>

        {/* Products Stack */}
        <div className="space-y-8 lg:space-y-12">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
