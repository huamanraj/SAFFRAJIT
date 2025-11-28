"use client"

import { motion } from "framer-motion"
import { useLanguage } from "./language-provider"
import Image from "next/image"
import { Shield, Leaf, Award, Heart, Globe, CheckCircle2 } from "lucide-react"

export function AboutPageContent() {
  const { t } = useLanguage()

  const values = [
    {
      icon: Shield,
      title: "Purity First",
      titleHi: "शुद्धता पहले",
      desc: "Every product undergoes rigorous lab testing to ensure 100% authenticity",
      descHi: "प्रत्येक उत्पाद 100% प्रामाणिकता सुनिश्चित करने के लिए कठोर लैब परीक्षण से गुजरता है",
    },
    {
      icon: Leaf,
      title: "Natural Excellence",
      titleHi: "प्राकृतिक उत्कृष्टता",
      desc: "Zero preservatives, artificial colors, or chemicals in any of our products",
      descHi: "हमारे किसी भी उत्पाद में कोई संरक्षक, कृत्रिम रंग या रसायन नहीं",
    },
    {
      icon: Award,
      title: "Direct Sourcing",
      titleHi: "सीधी सोर्सिंग",
      desc: "We work directly with verified producers in Kashmir and the Himalayas",
      descHi: "हम कश्मीर और हिमालय में सत्यापित उत्पादकों के साथ सीधे काम करते हैं",
    },
    {
      icon: Heart,
      title: "Customer Trust",
      titleHi: "ग्राहक विश्वास",
      desc: "Building lasting relationships through honest pricing and genuine products",
      descHi: "ईमानदार मूल्य निर्धारण और वास्तविक उत्पादों के माध्यम से स्थायी संबंध बनाना",
    },
  ]

  const milestones = [
    {
      year: "2020",
      event: "Founded with a mission to deliver pure wellness",
      eventHi: "शुद्ध कल्याण प्रदान करने के मिशन के साथ स्थापित",
    },
    { year: "2021", event: "Expanded to worldwide shipping", eventHi: "विश्वव्यापी शिपिंग में विस्तार" },
    {
      year: "2022",
      event: "Partnered with certified Himalayan sources",
      eventHi: "प्रमाणित हिमालयी स्रोतों के साथ साझेदारी",
    },
    { year: "2023", event: "Launched lab-verified quality assurance", eventHi: "लैब-सत्यापित गुणवत्ता आश्वासन लॉन्च किया" },
    {
      year: "2024",
      event: "Trusted by 10,000+ customers globally",
      eventHi: "विश्व स्तर पर 10,000+ ग्राहकों द्वारा विश्वसनीय",
    },
  ]

  const isHindi = t("nav.home") === "होम"

  return (
    <div className="pt-32 pb-20">
      {/* Hero Section - Added full-width hero image */}
      <section className="relative mb-24">
        <div className="absolute inset-0 h-[50vh] z-0">
          <Image
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80"
            alt="Himalayan mountains"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
              {isHindi ? "हमारी कहानी" : "Our Story"}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              {isHindi
                ? "सैफ्राजीत की स्थापना एक सरल विश्वास के साथ की गई थी: हर किसी को प्रकृति के सबसे शक्तिशाली उपहारों तक पहुंच मिलनी चाहिए, बिना किसी मिलावट या समझौते के।"
                : "SAFFRAJIT was founded with a simple belief: everyone deserves access to nature's most powerful gifts, without adulteration or compromise."}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section - Updated with premium saffron image */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 mb-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              {isHindi ? "हमारा मिशन" : "Our Mission"}
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {isHindi
                ? "हम प्राचीन आयुर्वेदिक ज्ञान और आधुनिक गुणवत्ता मानकों को जोड़ते हैं ताकि आपको दुनिया का सबसे शुद्ध केसर और शिलाजीत मिल सके। कश्मीर की घाटियों से लेकर हिमालय की चोटियों तक, हम सीधे सत्यापित उत्पादकों से काम करते हैं।"
                : "We bridge ancient Ayurvedic wisdom with modern quality standards to bring you the world's purest saffron and shilajit. From the valleys of Kashmir to the peaks of the Himalayas, we work directly with verified producers."}
            </p>
            <ul className="space-y-3">
              {[
                isHindi ? "हर बैच की लैब परीक्षण" : "Lab testing every batch",
                isHindi ? "कोई बिचौलिया नहीं, सीधी सोर्सिंग" : "No middlemen, direct sourcing",
                isHindi ? "निर्यात-ग्रेड पैकेजिंग" : "Export-grade packaging",
                isHindi ? "विश्वव्यापी डिलीवरी" : "Worldwide delivery",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-square rounded-3xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=800&q=80"
              alt="Saffron flowers in Kashmir"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-semibold text-foreground text-center mb-16"
          >
            {isHindi ? "हमारे मूल्य" : "Our Values"}
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-background rounded-2xl p-8 border border-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{isHindi ? value.titleHi : value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{isHindi ? value.descHi : value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-4xl mx-auto px-6 lg:px-8 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-semibold text-foreground text-center mb-16"
        >
          {isHindi ? "हमारी यात्रा" : "Our Journey"}
        </motion.h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-8 relative"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 border-4 border-background flex items-center justify-center flex-shrink-0 z-10">
                  <span className="text-sm font-bold text-primary">{milestone.year}</span>
                </div>
                <div className="pt-4">
                  <p className="text-foreground font-medium">{isHindi ? milestone.eventHi : milestone.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach - Added world map background */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=1920&q=80"
            alt="World map"
            fill
            className="object-cover opacity-5"
          />
        </div>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Globe className="w-16 h-16 text-primary mx-auto mb-8" />
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-6">
              {isHindi ? "विश्वव्यापी पहुंच" : "Global Reach"}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {isHindi
                ? "भारत से दुनिया भर में, हम हर पैकेज में शुद्धता प्रदान करते हैं। आयुर्वेदिक स्टोर, स्वास्थ्य खुदरा विक्रेताओं और व्यक्तिगत ग्राहकों द्वारा विश्वसनीय।"
                : "From India to across the globe, we deliver purity in every package. Trusted by Ayurvedic stores, health retailers, and individual customers seeking authentic wellness."}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
