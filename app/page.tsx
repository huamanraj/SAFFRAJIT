import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { AboutSection } from "@/components/about-section"
import { WhySection } from "@/components/why-section"
import { DeliverySection } from "@/components/delivery-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { HeroSkeleton, ProductsSkeleton } from "@/components/loading-skeleton"

export const revalidate = 86400

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <Suspense fallback={<HeroSkeleton />}>
        <HeroSection />
      </Suspense>

      <Suspense fallback={<ProductsSkeleton />}>
        <ProductsSection />
      </Suspense>

      <AboutSection />

      <WhySection />

      <DeliverySection />

      <ContactSection />

      <Footer />
    </main>
  )
}
