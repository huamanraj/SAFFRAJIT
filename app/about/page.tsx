import type { Metadata } from "next"
import { Suspense } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutPageContent } from "@/components/about-page-content"

export const metadata: Metadata = {
  title: "About Us - Our Story & Mission",
  description:
    "Learn about SAFFRAJIT's mission to deliver the purest Kashmiri Saffron and Himalayan Shilajit. Our commitment to authenticity, quality, and customer trust.",
  openGraph: {
    title: "About SAFFRAJIT - Our Story & Mission",
    description:
      "Learn about SAFFRAJIT's mission to deliver the purest wellness products directly from verified sources.",
  },
}

export const revalidate = 86400

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Suspense
        fallback={
          <div className="pt-32 pb-20">
            <div className="max-w-4xl mx-auto px-6 animate-pulse">
              <div className="h-12 bg-muted rounded-lg w-1/2 mx-auto mb-8" />
              <div className="space-y-4">
                <div className="h-4 bg-muted rounded w-full" />
                <div className="h-4 bg-muted rounded w-5/6" />
                <div className="h-4 bg-muted rounded w-4/6" />
              </div>
            </div>
          </div>
        }
      >
        <AboutPageContent />
      </Suspense>
      <Footer />
    </main>
  )
}
