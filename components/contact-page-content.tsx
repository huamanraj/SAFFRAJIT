"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "./language-provider"
import { Send, MessageCircle, MapPin, Clock, Package, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ContactPageContent() {
  const { t } = useLanguage()
  const isHindi = t("nav.home") === "होम"

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const whatsappNumber = "919876543210"
    const inquiryLabels: Record<string, string> = {
      order: "Product Order",
      bulk: "Bulk Order Inquiry",
      wholesale: "Wholesale/Business",
      support: "Customer Support",
      other: "General Inquiry",
    }

    const message = `
*New Inquiry from SAFFRAJIT Website*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Phone:* ${formData.phone}
*Inquiry Type:* ${inquiryLabels[formData.inquiryType] || formData.inquiryType}

*Message:*
${formData.message}
    `.trim()

    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank")
  }

  const contactMethods = [
    {
      icon: MessageCircle,
      title: isHindi ? "व्हाट्सएप" : "WhatsApp",
      detail: "+91 98765 43210",
      desc: isHindi ? "तुरंत प्रतिक्रिया" : "Instant response",
    },
    {
      icon: Clock,
      title: isHindi ? "कार्य समय" : "Working Hours",
      detail: isHindi ? "सोम-शनि, 9AM-9PM" : "Mon-Sat, 9AM-9PM IST",
      desc: isHindi ? "भारतीय समय" : "Indian Standard Time",
    },
    {
      icon: MapPin,
      title: isHindi ? "सेवा क्षेत्र" : "Service Area",
      detail: isHindi ? "विश्वव्यापी" : "Worldwide",
      desc: isHindi ? "पैन-इंडिया + अंतर्राष्ट्रीय" : "Pan-India + International",
    },
  ]

  const inquiryTypes = [
    { value: "order", label: isHindi ? "उत्पाद ऑर्डर" : "Product Order" },
    { value: "bulk", label: isHindi ? "थोक ऑर्डर" : "Bulk Order" },
    { value: "wholesale", label: isHindi ? "थोक/व्यापार" : "Wholesale/Business" },
    { value: "support", label: isHindi ? "ग्राहक सहायता" : "Customer Support" },
    { value: "other", label: isHindi ? "अन्य" : "Other" },
  ]

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
            {isHindi ? "संपर्क करें" : "Contact Us"}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            {isHindi
              ? "हम आपकी सहायता के लिए यहाँ हैं। ऑर्डर, थोक पूछताछ, या किसी भी प्रश्न के लिए संपर्क करें।"
              : "We're here to help. Reach out for orders, bulk inquiries, or any questions you might have."}
          </p>
        </motion.div>

        {/* Contact Methods */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {contactMethods.map((method, index) => (
            <motion.div
              key={method.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="bg-muted/50 rounded-2xl p-6 text-center hover:bg-muted transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <method.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{method.title}</h3>
              <p className="text-lg font-medium text-foreground mb-1">{method.detail}</p>
              <p className="text-sm text-muted-foreground">{method.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="lg:col-span-3"
          >
            <div className="bg-background rounded-3xl p-8 border border-border shadow-sm">
              <h2 className="text-2xl font-semibold text-foreground mb-6">
                {isHindi ? "हमें संदेश भेजें" : "Send us a Message"}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">{isHindi ? "नाम *" : "Name *"}</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder={isHindi ? "आपका नाम" : "Your name"}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{isHindi ? "ईमेल" : "Email"}</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder={isHindi ? "आपका ईमेल" : "Your email"}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{isHindi ? "फ़ोन नंबर *" : "Phone Number *"}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder={isHindi ? "+91 XXXXX XXXXX" : "+91 XXXXX XXXXX"}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="inquiryType">{isHindi ? "पूछताछ प्रकार *" : "Inquiry Type *"}</Label>
                    <Select
                      value={formData.inquiryType}
                      onValueChange={(value) => setFormData({ ...formData, inquiryType: value })}
                      required
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder={isHindi ? "चुनें" : "Select"} />
                      </SelectTrigger>
                      <SelectContent>
                        {inquiryTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{isHindi ? "संदेश *" : "Message *"}</Label>
                  <Textarea
                    id="message"
                    placeholder={isHindi ? "आप क्या जानना चाहते हैं?" : "What would you like to know?"}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={5}
                    className="resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gap-2 h-12">
                  <Send className="w-4 h-4" />
                  {isHindi ? "व्हाट्सएप पर भेजें" : "Send via WhatsApp"}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Quick Links */}
            <div className="bg-muted/50 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-primary" />
                {isHindi ? "त्वरित लिंक" : "Quick Links"}
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="/#products" className="text-muted-foreground hover:text-primary transition-colors">
                    {isHindi ? "→ उत्पाद देखें" : "→ Browse Products"}
                  </a>
                </li>
                <li>
                  <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                    {isHindi ? "→ हमारे बारे में" : "→ About Us"}
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                    {isHindi ? "→ शिपिंग जानकारी" : "→ Shipping Info"}
                  </a>
                </li>
              </ul>
            </div>

            {/* Business Inquiry */}
            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                {isHindi ? "व्यावसायिक पूछताछ" : "Business Inquiries"}
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                {isHindi
                  ? "थोक ऑर्डर, प्राइवेट लेबलिंग, और व्यापार साझेदारी के लिए संपर्क करें।"
                  : "For bulk orders, private labeling, and business partnerships, get in touch with us."}
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• {isHindi ? "थोक छूट उपलब्ध" : "Bulk discounts available"}</li>
                <li>• {isHindi ? "कस्टम पैकेजिंग" : "Custom packaging options"}</li>
                <li>• {isHindi ? "B2B मूल्य निर्धारण" : "B2B pricing"}</li>
              </ul>
            </div>

            {/* Response Time */}
            <div className="bg-background rounded-2xl p-6 border border-border">
              <p className="text-sm text-muted-foreground">
                {isHindi
                  ? "💬 हम आमतौर पर 1-2 घंटे के भीतर जवाब देते हैं। थोक पूछताछ के लिए 24 घंटे का समय लग सकता है।"
                  : "💬 We typically respond within 1-2 hours. Bulk inquiries may take up to 24 hours."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
