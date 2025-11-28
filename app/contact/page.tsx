import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactPageContent } from "@/components/contact-page-content"

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact SAFFRAJIT for inquiries about premium Kashmiri Saffron and Himalayan Shilajit. We're here to help with orders, bulk inquiries, and support.",
  openGraph: {
    title: "Contact SAFFRAJIT",
    description: "Get in touch with us for orders, bulk inquiries, and support.",
  },
}

export const revalidate = 86400

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <ContactPageContent />
      <Footer />
    </main>
  )
}
