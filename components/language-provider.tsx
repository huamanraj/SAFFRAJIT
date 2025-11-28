"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "hi"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.about": "About",
    "nav.why": "Why Us",
    "nav.contact": "Contact",
    "nav.order": "Order on WhatsApp",

    // Hero
    "hero.tagline": "The Power of Purity",
    "hero.subtitle":
      "Premium Kashmiri & Irani Saffron and Pure Shilajit — with no adulteration and absolutely no compromise.",
    "hero.cta": "Explore Products",
    "hero.cta2": "Order Now",

    // Products - Added missing product translations
    "products.collection": "Collection",
    "products.title": "Our Products",
    "products.subtitle": "Handpicked from the finest sources, delivered with care",
    "products.selectSize": "Select Size",
    "products.orderWhatsApp": "Order on WhatsApp",
    "products.saffron.name": "Premium Saffron",
    "products.saffron.origin": "Kashmiri & Irani",
    "products.saffron.desc": "Experience the rich aroma, deep natural color, and authentic taste of real saffron.",
    "products.saffron.benefit1": "Supports immunity and heart health",
    "products.saffron.benefit2": "Enhances memory and mood",
    "products.saffron.benefit3": "Improves skin glow and vitality",
    "products.shilajit.name": "Pure Shilajit",
    "products.shilajit.origin": "Himalayan",
    "products.shilajit.desc": "A natural wellness booster, rich in essential minerals and fulvic acid.",
    "products.shilajit.benefit1": "Enhances strength and stamina",
    "products.shilajit.benefit2": "Supports immunity and wellness",
    "products.shilajit.benefit3": "Improves energy and focus",

    // About - Added missing about translations
    "about.label": "About Us",
    "about.title": "Our Promise",
    "about.desc":
      "At Saffrajit, we bring you the purest and most powerful gifts of nature. We don't just sell products — we provide purity, wellness, and trust in every package.",
    "about.sourcing": "Direct Sourcing",
    "about.sourcing.desc": "From verified producers",
    "about.tested": "Lab Tested",
    "about.tested.desc": "Purity and safety standards",
    "about.pure": "Zero Additives",
    "about.pure.desc": "No preservatives or chemicals",
    "about.packaging": "Premium Packaging",
    "about.packaging.desc": "Secure, export-grade",
    "about.pureNatural": "Pure & Natural",
    "about.labVerified": "Lab Verified Quality",

    // Why Choose
    "why.title": "Why Choose Saffrajit?",
    "why.authentic": "100% Authentic & Verified",
    "why.sourcing": "Direct from Original Sources",
    "why.quality": "No Adulteration",
    "why.premium": "Aroma, Effectiveness & Safety",
    "why.pricing": "Best Quality at Right Price",
    "why.belief": "Real Wellness Comes from Real Purity.",

    // Delivery - Added missing delivery translations
    "delivery.label": "Global Reach",
    "delivery.title": "Worldwide Delivery",
    "delivery.subtitle": "We proudly supply our products to customers around the globe.",
    "delivery.worldwide": "Worldwide Shipping",
    "delivery.india": "Pan-India Online Delivery",
    "delivery.offline": "Offline Supplies to Health Stores",
    "delivery.bulk": "Bulk Orders & Private Labeling",
    "delivery.tagline": "No matter where you are — we deliver purity to your doorstep.",

    // Contact - Added contact translations
    "contact.title": "Get in Touch",
    "contact.subtitle": "Have questions? We'd love to hear from you.",
    "contact.name": "Full Name",
    "contact.email": "Email Address",
    "contact.phone": "Phone Number",
    "contact.inquiry": "Inquiry Type",
    "contact.message": "Your Message",
    "contact.send": "Send via WhatsApp",
    "contact.inquiryTypes.general": "General Inquiry",
    "contact.inquiryTypes.order": "Product Order",
    "contact.inquiryTypes.bulk": "Bulk Order",
    "contact.inquiryTypes.wholesale": "Wholesale Partnership",
    "contact.inquiryTypes.support": "Customer Support",

    // Footer
    "footer.tagline": "The Power of Purity",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms & Conditions",
    "footer.about": "About Us",
    "footer.contact": "Contact",
  },
  hi: {
    // Navigation
    "nav.home": "होम",
    "nav.products": "उत्पाद",
    "nav.about": "हमारे बारे में",
    "nav.why": "क्यों चुनें",
    "nav.contact": "संपर्क",
    "nav.order": "WhatsApp पर ऑर्डर करें",

    // Hero
    "hero.tagline": "शुद्धता की शक्ति",
    "hero.subtitle": "प्रीमियम कश्मीरी और ईरानी केसर और शुद्ध शिलाजीत — बिना किसी मिलावट और बिना किसी समझौते के।",
    "hero.cta": "उत्पाद देखें",
    "hero.cta2": "अभी ऑर्डर करें",

    // Products - Added missing Hindi product translations
    "products.collection": "संग्रह",
    "products.title": "हमारे उत्पाद",
    "products.subtitle": "बेहतरीन स्रोतों से चुने गए, देखभाल के साथ वितरित",
    "products.selectSize": "आकार चुनें",
    "products.orderWhatsApp": "WhatsApp पर ऑर्डर करें",
    "products.saffron.name": "प्रीमियम केसर",
    "products.saffron.origin": "कश्मीरी और ईरानी",
    "products.saffron.desc": "असली केसर की समृद्ध खुशबू, गहरे प्राकृतिक रंग और प्रामाणिक स्वाद का अनुभव करें।",
    "products.saffron.benefit1": "प्रतिरक्षा और हृदय स्वास्थ्य में सहायक",
    "products.saffron.benefit2": "स्मृति और मनोदशा में सुधार",
    "products.saffron.benefit3": "त्वचा की चमक और जीवन शक्ति बढ़ाता है",
    "products.shilajit.name": "शुद्ध शिलाजीत",
    "products.shilajit.origin": "हिमालयी",
    "products.shilajit.desc": "आवश्यक खनिजों और फुल्विक एसिड से भरपूर प्राकृतिक कल्याण बूस्टर।",
    "products.shilajit.benefit1": "शक्ति और सहनशक्ति बढ़ाता है",
    "products.shilajit.benefit2": "प्रतिरक्षा और कल्याण में सहायक",
    "products.shilajit.benefit3": "ऊर्जा और फोकस में सुधार",

    // About - Added missing Hindi about translations
    "about.label": "हमारे बारे में",
    "about.title": "हमारा वादा",
    "about.desc":
      "सैफ्राजीत में, हम आपके लिए प्रकृति के सबसे शुद्ध और शक्तिशाली उपहार लाते हैं। हम सिर्फ उत्पाद नहीं बेचते — हम हर पैकेज में शुद्धता, कल्याण और विश्वास प्रदान करते हैं।",
    "about.sourcing": "सीधी सोर्सिंग",
    "about.sourcing.desc": "सत्यापित उत्पादकों से",
    "about.tested": "लैब परीक्षित",
    "about.tested.desc": "शुद्धता और सुरक्षा मानक",
    "about.pure": "कोई एडिटिव नहीं",
    "about.pure.desc": "कोई संरक्षक या रसायन नहीं",
    "about.packaging": "प्रीमियम पैकेजिंग",
    "about.packaging.desc": "सुरक्षित, निर्यात-ग्रेड",
    "about.pureNatural": "शुद्ध और प्राकृतिक",
    "about.labVerified": "लैब सत्यापित गुणवत्ता",

    // Why Choose
    "why.title": "सैफ्राजीत क्यों चुनें?",
    "why.authentic": "100% प्रामाणिक और सत्यापित",
    "why.sourcing": "मूल स्रोतों से सीधे",
    "why.quality": "कोई मिलावट नहीं",
    "why.premium": "खुशबू, प्रभावशीलता और सुरक्षा",
    "why.pricing": "सही कीमत पर सर्वोत्तम गुणवत्ता",
    "why.belief": "असली कल्याण असली शुद्धता से आता है।",

    // Delivery - Added missing Hindi delivery translations
    "delivery.label": "वैश्विक पहुंच",
    "delivery.title": "विश्वव्यापी डिलीवरी",
    "delivery.subtitle": "हम गर्व से दुनिया भर के ग्राहकों को अपने उत्पाद प्रदान करते हैं।",
    "delivery.worldwide": "विश्वव्यापी शिपिंग",
    "delivery.india": "पैन-इंडिया ऑनलाइन डिलीवरी",
    "delivery.offline": "स्वास्थ्य स्टोर्स को ऑफलाइन आपूर्ति",
    "delivery.bulk": "थोक ऑर्डर और प्राइवेट लेबलिंग",
    "delivery.tagline": "आप जहां भी हों — हम शुद्धता आपके दरवाजे तक पहुंचाते हैं।",

    // Contact - Added Hindi contact translations
    "contact.title": "संपर्क करें",
    "contact.subtitle": "कोई सवाल है? हमें आपसे सुनना अच्छा लगेगा।",
    "contact.name": "पूरा नाम",
    "contact.email": "ईमेल पता",
    "contact.phone": "फोन नंबर",
    "contact.inquiry": "पूछताछ का प्रकार",
    "contact.message": "आपका संदेश",
    "contact.send": "WhatsApp से भेजें",
    "contact.inquiryTypes.general": "सामान्य पूछताछ",
    "contact.inquiryTypes.order": "उत्पाद ऑर्डर",
    "contact.inquiryTypes.bulk": "थोक ऑर्डर",
    "contact.inquiryTypes.wholesale": "थोक विक्रेता साझेदारी",
    "contact.inquiryTypes.support": "ग्राहक सहायता",

    // Footer
    "footer.tagline": "शुद्धता की शक्ति",
    "footer.rights": "सर्वाधिकार सुरक्षित।",
    "footer.privacy": "गोपनीयता नीति",
    "footer.terms": "नियम और शर्तें",
    "footer.about": "हमारे बारे में",
    "footer.contact": "संपर्क",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
