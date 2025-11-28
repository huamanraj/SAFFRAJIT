import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PrivacyPolicyContent } from "@/components/privacy-policy-content"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "SAFFRAJIT Privacy Policy - Learn how we collect, use, and protect your personal information when you use our services.",
  robots: {
    index: true,
    follow: true,
  },
}

export const revalidate = 86400

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <PrivacyPolicyContent />
      <Footer />
    </main>
  )
}
