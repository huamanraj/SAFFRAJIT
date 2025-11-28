"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "./language-provider"
import { Send, MessageCircle, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export function ContactSection() {
  const { t } = useLanguage()
  const isHindi = t("nav.home") === "होम"

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappNumber = "919876543210"
    const message = `
*New Inquiry from SAFFRAJIT Website*

*Name:* ${formData.name}
*Phone:* ${formData.phone}

*Message:*
${formData.message}
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  const contactInfo = [
    {
      icon: MessageCircle,
      title: isHindi ? "व्हाट्सएप" : "WhatsApp",
      detail: "+91 98765 43210",
    },
    {
      icon: MapPin,
      title: isHindi ? "स्थान" : "Location",
      detail: isHindi ? "भारत" : "India",
    },
    {
      icon: Clock,
      title: isHindi ? "प्रतिक्रिया समय" : "Response Time",
      detail: isHindi ? "24 घंटे के भीतर" : "Within 24 hours",
    },
  ]

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
            {isHindi ? "संपर्क करें" : "Get in Touch"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {isHindi
              ? "कोई प्रश्न है? हम मदद के लिए यहाँ हैं। नीचे फ़ॉर्म भरें और हम व्हाट्सएप पर आपसे संपर्क करेंगे।"
              : "Have questions? We're here to help. Fill out the form below and we'll connect with you on WhatsApp."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">{isHindi ? "आपका नाम" : "Your Name"}</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder={isHindi ? "नाम दर्ज करें" : "Enter your name"}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="h-12 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">{isHindi ? "फ़ोन नंबर" : "Phone Number"}</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder={isHindi ? "फ़ोन नंबर दर्ज करें" : "Enter your phone number"}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="h-12 bg-background"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{isHindi ? "संदेश" : "Message"}</Label>
                <Textarea
                  id="message"
                  placeholder={isHindi ? "आपका संदेश..." : "Your message..."}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-background resize-none"
                />
              </div>

              <Button type="submit" size="lg" className="w-full gap-2">
                <Send className="w-4 h-4" />
                {isHindi ? "व्हाट्सएप पर भेजें" : "Send via WhatsApp"}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-8">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                    <p className="text-muted-foreground">{info.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="mt-12 p-6 rounded-2xl bg-primary/5 border border-primary/10"
            >
              <p className="text-sm text-muted-foreground">
                {isHindi
                  ? "🌿 हम सोमवार से शनिवार, सुबह 9 बजे से रात 9 बजे तक उपलब्ध हैं। थोक ऑर्डर और बिजनेस पूछताछ का स्वागत है!"
                  : "🌿 We're available Monday to Saturday, 9 AM to 9 PM IST. Bulk orders and business inquiries are welcome!"}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
