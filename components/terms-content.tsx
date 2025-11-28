"use client"

import { motion } from "framer-motion"
import { useLanguage } from "./language-provider"

export function TermsContent() {
  const { t } = useLanguage()
  const isHindi = t("nav.home") === "होम"

  const sections = [
    {
      title: "Order Process",
      titleHi: "ऑर्डर प्रक्रिया",
      content: `All orders are placed through WhatsApp for personalized service:
      • Contact us with your product requirements
      • We confirm availability and pricing
      • Payment is processed before shipping
      • You receive tracking information once shipped
      • Orders are typically processed within 1-2 business days`,
      contentHi: `व्यक्तिगत सेवा के लिए सभी ऑर्डर व्हाट्सएप के माध्यम से दिए जाते हैं:
      • अपनी उत्पाद आवश्यकताओं के साथ हमसे संपर्क करें
      • हम उपलब्धता और मूल्य की पुष्टि करते हैं
      • शिपिंग से पहले भुगतान प्रोसेस किया जाता है
      • शिप होने के बाद आपको ट्रैकिंग जानकारी प्राप्त होती है
      • ऑर्डर आमतौर पर 1-2 व्यावसायिक दिनों के भीतर प्रोसेस होते हैं`,
    },
    {
      title: "Pricing & Payment",
      titleHi: "मूल्य निर्धारण और भुगतान",
      content: `Our pricing is transparent and fair:
      • Prices are quoted in INR for domestic orders
      • International orders are quoted in USD
      • Shipping costs are calculated based on destination
      • We accept UPI, bank transfer, and international payment methods
      • Bulk order discounts available upon request`,
      contentHi: `हमारा मूल्य निर्धारण पारदर्शी और उचित है:
      • घरेलू ऑर्डर के लिए कीमतें INR में बताई जाती हैं
      • अंतर्राष्ट्रीय ऑर्डर USD में बताए जाते हैं
      • शिपिंग लागत गंतव्य के आधार पर गणना की जाती है
      • हम UPI, बैंक ट्रांसफर और अंतर्राष्ट्रीय भुगतान विधियां स्वीकार करते हैं
      • अनुरोध पर थोक ऑर्डर छूट उपलब्ध`,
    },
    {
      title: "Shipping & Delivery",
      titleHi: "शिपिंग और डिलीवरी",
      content: `We deliver worldwide with care:
      • Domestic delivery: 3-7 business days
      • International delivery: 7-21 business days
      • All products are securely packaged
      • Tracking provided for all shipments
      • Customs duties (if applicable) are buyer's responsibility`,
      contentHi: `हम देखभाल के साथ विश्वव्यापी डिलीवरी करते हैं:
      • घरेलू डिलीवरी: 3-7 व्यावसायिक दिन
      • अंतर्राष्ट्रीय डिलीवरी: 7-21 व्यावसायिक दिन
      • सभी उत्पाद सुरक्षित रूप से पैक किए जाते हैं
      • सभी शिपमेंट के लिए ट्रैकिंग प्रदान की जाती है
      • सीमा शुल्क (यदि लागू हो) खरीदार की जिम्मेदारी है`,
    },
    {
      title: "Returns & Refunds",
      titleHi: "वापसी और रिफंड",
      content: `Your satisfaction is our priority:
      • Report any issues within 48 hours of delivery
      • Damaged products will be replaced at no extra cost
      • Refunds processed within 5-7 business days
      • Products must be unopened for return eligibility
      • Contact us via WhatsApp for any concerns`,
      contentHi: `आपकी संतुष्टि हमारी प्राथमिकता है:
      • डिलीवरी के 48 घंटे के भीतर किसी भी समस्या की रिपोर्ट करें
      • क्षतिग्रस्त उत्पादों को बिना किसी अतिरिक्त लागत के बदला जाएगा
      • रिफंड 5-7 व्यावसायिक दिनों के भीतर प्रोसेस किया जाता है
      • वापसी पात्रता के लिए उत्पाद खोले नहीं होने चाहिए
      • किसी भी चिंता के लिए व्हाट्सएप पर हमसे संपर्क करें`,
    },
    {
      title: "Product Authenticity",
      titleHi: "उत्पाद प्रामाणिकता",
      content: `We guarantee 100% authentic products:
      • All products are lab-tested for purity
      • Certificate of authenticity available on request
      • No artificial additives, colors, or preservatives
      • Direct sourcing from verified origins
      • Quality guarantee on every purchase`,
      contentHi: `हम 100% प्रामाणिक उत्पादों की गारंटी देते हैं:
      • सभी उत्पाद शुद्धता के लिए लैब-परीक्षित हैं
      • अनुरोध पर प्रामाणिकता प्रमाणपत्र उपलब्ध
      • कोई कृत्रिम योजक, रंग या संरक्षक नहीं
      • सत्यापित मूल से सीधी सोर्सिंग
      • हर खरीद पर गुणवत्ता गारंटी`,
    },
    {
      title: "Limitation of Liability",
      titleHi: "दायित्व की सीमा",
      content: `Please note:
      • Our products are wellness supplements, not medicines
      • Consult a healthcare provider before use if you have medical conditions
      • Results may vary based on individual factors
      • We are not liable for misuse of products
      • Follow recommended usage guidelines`,
      contentHi: `कृपया ध्यान दें:
      • हमारे उत्पाद वेलनेस सप्लीमेंट हैं, दवाएं नहीं
      • यदि आपको चिकित्सा स्थितियां हैं तो उपयोग से पहले स्वास्थ्य सेवा प्रदाता से परामर्श करें
      • व्यक्तिगत कारकों के आधार पर परिणाम भिन्न हो सकते हैं
      • उत्पादों के दुरुपयोग के लिए हम जिम्मेदार नहीं हैं
      • अनुशंसित उपयोग दिशानिर्देशों का पालन करें`,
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
            {isHindi ? "नियम और शर्तें" : "Terms & Conditions"}
          </h1>
          <p className="text-muted-foreground">{isHindi ? "अंतिम अपडेट: नवंबर 2024" : "Last updated: November 2024"}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <p className="text-lg text-muted-foreground mb-12">
            {isHindi
              ? "सैफ्राजीत की सेवाओं का उपयोग करके, आप इन नियमों और शर्तों से सहमत होते हैं। कृपया ऑर्डर देने से पहले इन्हें ध्यान से पढ़ें।"
              : "By using SAFFRAJIT's services, you agree to these terms and conditions. Please read them carefully before placing an order."}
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
