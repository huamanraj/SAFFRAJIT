"use client"

import { motion } from "framer-motion"
import { useLanguage } from "./language-provider"

export function PrivacyPolicyContent() {
  const { t } = useLanguage()
  const isHindi = t("nav.home") === "होम"

  const sections = [
    {
      title: "Information We Collect",
      titleHi: "हम कौन सी जानकारी एकत्र करते हैं",
      content: `When you contact us or place an order via WhatsApp, we may collect:
      • Your name and contact information
      • Delivery address
      • Order details and preferences
      • Communication history for order fulfillment`,
      contentHi: `जब आप हमसे संपर्क करते हैं या व्हाट्सएप के माध्यम से ऑर्डर देते हैं, तो हम एकत्र कर सकते हैं:
      • आपका नाम और संपर्क जानकारी
      • डिलीवरी पता
      • ऑर्डर विवरण और प्राथमिकताएं
      • ऑर्डर पूर्ति के लिए संचार इतिहास`,
    },
    {
      title: "How We Use Your Information",
      titleHi: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
      content: `We use your information to:
      • Process and fulfill your orders
      • Communicate about your orders and inquiries
      • Improve our products and services
      • Send updates about new products (with your consent)`,
      contentHi: `हम आपकी जानकारी का उपयोग करते हैं:
      • आपके ऑर्डर को प्रोसेस और पूरा करने के लिए
      • आपके ऑर्डर और पूछताछ के बारे में संवाद करने के लिए
      • हमारे उत्पादों और सेवाओं में सुधार करने के लिए
      • नए उत्पादों के बारे में अपडेट भेजने के लिए (आपकी सहमति से)`,
    },
    {
      title: "Data Protection",
      titleHi: "डेटा सुरक्षा",
      content: `We take your privacy seriously:
      • Your data is never sold to third parties
      • We use secure communication channels
      • Personal information is only shared with delivery partners as necessary
      • You can request deletion of your data at any time`,
      contentHi: `हम आपकी गोपनीयता को गंभीरता से लेते हैं:
      • आपका डेटा कभी तीसरे पक्ष को नहीं बेचा जाता
      • हम सुरक्षित संचार चैनलों का उपयोग करते हैं
      • व्यक्तिगत जानकारी केवल आवश्यकतानुसार डिलीवरी भागीदारों के साथ साझा की जाती है
      • आप किसी भी समय अपने डेटा को हटाने का अनुरोध कर सकते हैं`,
    },
    {
      title: "Cookies & Analytics",
      titleHi: "कुकीज़ और एनालिटिक्स",
      content: `Our website uses minimal cookies:
      • Essential cookies for site functionality
      • Analytics to improve user experience
      • No advertising or tracking cookies
      You can disable cookies in your browser settings.`,
      contentHi: `हमारी वेबसाइट न्यूनतम कुकीज़ का उपयोग करती है:
      • साइट कार्यक्षमता के लिए आवश्यक कुकीज़
      • उपयोगकर्ता अनुभव में सुधार के लिए एनालिटिक्स
      • कोई विज्ञापन या ट्रैकिंग कुकीज़ नहीं
      आप अपनी ब्राउज़र सेटिंग्स में कुकीज़ को अक्षम कर सकते हैं।`,
    },
    {
      title: "Contact Us",
      titleHi: "हमसे संपर्क करें",
      content: `For any privacy-related questions or requests, please contact us via WhatsApp or email. We respond within 24-48 hours.`,
      contentHi: `किसी भी गोपनीयता संबंधी प्रश्न या अनुरोध के लिए, कृपया व्हाट्सएप या ईमेल के माध्यम से हमसे संपर्क करें। हम 24-48 घंटों के भीतर जवाब देते हैं।`,
    },
  ]

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-semibold text-foreground mb-4">
            {isHindi ? "गोपनीयता नीति" : "Privacy Policy"}
          </h1>
          <p className="text-muted-foreground">{isHindi ? "अंतिम अपडेट: नवंबर 2024" : "Last updated: November 2024"}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="prose prose-neutral dark:prose-invert max-w-none"
        >
          <p className="text-lg text-muted-foreground mb-12">
            {isHindi
              ? "सैफ्राजीत में, हम आपकी गोपनीयता की रक्षा के लिए प्रतिबद्ध हैं। यह नीति बताती है कि हम आपकी जानकारी कैसे एकत्र, उपयोग और सुरक्षित करते हैं।"
              : "At SAFFRAJIT, we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information."}
          </p>

          <div className="space-y-12">
            {sections.map((section, index) => (
              <motion.section
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <h2 className="text-2xl font-semibold text-foreground mb-4">
                  {isHindi ? section.titleHi : section.title}
                </h2>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {isHindi ? section.contentHi : section.content}
                </p>
              </motion.section>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
