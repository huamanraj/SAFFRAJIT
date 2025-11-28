"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "./language-provider"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()
  const isHindi = t("nav.home") === "होम"

  const whatsappNumber = "919876543210"
  const whatsappMessage = encodeURIComponent("Hello! I would like to know more about SAFFRAJIT products.")
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

  const footerLinks = {
    products: [
      { href: "/#products", label: isHindi ? "केसर" : "Saffron" },
      { href: "/#products", label: isHindi ? "शिलाजीत" : "Shilajit" },
    ],
    company: [
      { href: "/about", label: isHindi ? "हमारे बारे में" : "About Us" },
      { href: "/contact", label: isHindi ? "संपर्क" : "Contact" },
    ],
    legal: [
      { href: "/privacy-policy", label: isHindi ? "गोपनीयता नीति" : "Privacy Policy" },
      { href: "/terms", label: isHindi ? "नियम और शर्तें" : "Terms & Conditions" },
    ],
  }

  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/chatgpt-20image-20nov-2028-2c-202025-2c-2004-35-13-20pm.png"
                alt="SAFFRAJIT"
                width={48}
                height={48}
                className="rounded-full"
              />
              <span className="text-2xl font-semibold text-foreground">SAFFRAJIT</span>
            </Link>
            <p className="text-muted-foreground mb-6 max-w-xs">{t("footer.tagline")}</p>
            <motion.a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {isHindi ? "हमसे संपर्क करें" : "Contact Us"}
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{isHindi ? "उत्पाद" : "Products"}</h3>
            <ul className="space-y-3">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{isHindi ? "कंपनी" : "Company"}</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">{isHindi ? "कानूनी" : "Legal"}</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SAFFRAJIT. {t("footer.rights")}
          </p>
          <p className="text-sm text-muted-foreground">{isHindi ? "भारत में बनाया गया 🇮🇳" : "Made in India 🇮🇳"}</p>
        </div>
      </div>
    </footer>
  )
}
