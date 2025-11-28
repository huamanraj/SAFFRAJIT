import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { TermsContent } from "@/components/terms-content"

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "SAFFRAJIT Terms and Conditions - Read our terms of service, ordering policies, shipping information, and return policy.",
  robots: {
    index: true,
    follow: true,
  },
}

export const revalidate = 86400

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <TermsContent />
      <Footer />
    </main>
  )
}
