import type { Locale, ProjectCategory } from "./site";

export type FilterKey = "All" | ProjectCategory;

export interface UIStrings {
  skipToContent: string;
  nav: {
    label: string;
    about: string;
    projects: string;
    contact: string;
    menu: string;
    closeMenu: string;
  };
  actions: {
    share: string;
    shareShort: string;
    copied: string;
    copyFailed: string;
    shareAria: string;
    copiedAria: string;
    viewProjects: string;
    getInTouch: string;
    viewProject: string;
    verify: string;
    backToTop: string;
    sendEmail: string;
    whatsapp: string;
    whatsappFloat: string;
    linkedin: string;
    scrollToAbout: string;
  };
  hero: {
    socials: string;
  };
  about: {
    eyebrow: string;
    focusHeading: string;
    skills: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    filters: Record<FilterKey, string>;
    filtersLabel: string;
    privateProject: string;
    count: (n: number) => string;
    carouselLabel: string;
    prevProject: string;
    nextProject: string;
    pauseAutoplay: string;
    playAutoplay: string;
    swipeHint: string;
    livePreview: string;
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    credential: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    emailAria: string;
    whatsappAria: string;
    linkedinAria: string;
    fallback: string;
    orLinkedIn: string;
  };
  footer: {
    rights: (year: number) => string;
  };
  language: {
    label: string;
    switchTo: string;
    en: string;
    ar: string;
  };
}

export const ui: Record<Locale, UIStrings> = {
  en: {
    skipToContent: "Skip to content",
    nav: {
      label: "Primary navigation",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      menu: "Open menu",
      closeMenu: "Close menu",
    },
    actions: {
      share: "Share Profile",
      shareShort: "Share",
      copied: "Copied",
      copyFailed: "Try again",
      shareAria: "Copy this profile URL to the clipboard",
      copiedAria: "Profile URL copied to the clipboard",
      viewProjects: "View projects",
      getInTouch: "Get in touch",
      viewProject: "View project",
      verify: "Verify",
      backToTop: "Back to top",
      sendEmail: "Send an email",
      whatsapp: "WhatsApp",
      whatsappFloat: "Chat on WhatsApp",
      linkedin: "Connect on LinkedIn",
      scrollToAbout: "Scroll to the About section",
    },
    hero: {
      socials: "Social media profiles",
    },
    about: {
      eyebrow: "About",
      focusHeading: "What I focus on",
      skills: "Technical toolkit",
    },
    projects: {
      eyebrow: "Portfolio",
      heading: "Projects & experiments.",
      subtitle:
        "A selection of digital products, engineering work, and business initiatives.",
      filters: {
        All: "All",
        Software: "Software",
        Engineering: "Engineering",
        Business: "Business",
      },
      filtersLabel: "Filter projects by category",
      privateProject: "Private project",
      count: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
      carouselLabel: "Project carousel",
      prevProject: "Previous project",
      nextProject: "Next project",
      pauseAutoplay: "Pause auto-scroll",
      playAutoplay: "Play auto-scroll",
      swipeHint: "Swipe or use the arrows",
      livePreview: "Live site",
    },
    certificates: {
      eyebrow: "Certificates",
      heading: "Learning & growth.",
      subtitle:
        "Continuous learning is part of the engineering mindset — a few completed programs.",
      credential: "Professional certificate",
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let’s build something meaningful.",
      description:
        "For collaborations, projects, or a professional connection, feel free to reach out.",
      emailAria: "Send an email to Ahmed Abdelsalam Nassar",
      whatsappAria: "Message Ahmed Abdelsalam Nassar on WhatsApp",
      linkedinAria: "Connect with Ahmed Abdelsalam Nassar on LinkedIn",
      fallback:
        "Prefer a direct message? Connect with me on LinkedIn.",
      orLinkedIn: "Or connect on LinkedIn",
    },
    footer: {
      rights: (year) => `© ${year} Ahmed Abdelsalam Nassar. All rights reserved.`,
    },
    language: {
      label: "Language",
      switchTo: "Switch to Arabic",
      en: "English",
      ar: "Arabic",
    },
  },
  ar: {
    skipToContent: "انتقل إلى المحتوى",
    nav: {
      label: "التنقل الرئيسي",
      about: "نبذة",
      projects: "المشاريع",
      contact: "تواصل",
      menu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    actions: {
      share: "مشاركة الملف",
      shareShort: "مشاركة",
      copied: "تم النسخ",
      copyFailed: "حاول مجدداً",
      shareAria: "نسخ رابط هذا الملف الشخصي",
      copiedAria: "تم نسخ رابط الملف الشخصي",
      viewProjects: "عرض المشاريع",
      getInTouch: "تواصل معي",
      viewProject: "عرض المشروع",
      verify: "تحقق",
      backToTop: "العودة للأعلى",
      sendEmail: "إرسال بريد إلكتروني",
      whatsapp: "واتساب",
      whatsappFloat: "تواصل عبر واتساب",
      linkedin: "تواصل عبر LinkedIn",
      scrollToAbout: "انتقل إلى قسم النبذة",
    },
    hero: {
      socials: "حسابات التواصل الاجتماعي",
    },
    about: {
      eyebrow: "نبذة",
      focusHeading: "مجالات التركيز",
      skills: "الأدوات التقنية",
    },
    projects: {
      eyebrow: "أعمالي",
      heading: "مشاريع وتجارب.",
      subtitle:
        "مجموعة مختارة من المنتجات الرقمية والأعمال الهندسية والمبادرات التجارية.",
      filters: {
        All: "الكل",
        Software: "برمجيات",
        Engineering: "هندسة",
        Business: "أعمال",
      },
      filtersLabel: "تصفية المشاريع حسب التصنيف",
      privateProject: "مشروع خاص",
      count: (n) => `${n} ${n === 1 ? "مشروع" : "مشاريع"}`,
      carouselLabel: "عرض المشاريع",
      prevProject: "المشروع السابق",
      nextProject: "المشروع التالي",
      pauseAutoplay: "إيقاف التمرير التلقائي",
      playAutoplay: "تشغيل التمرير التلقائي",
      swipeHint: "اسحب أو استخدم الأسهم",
      livePreview: "موقع مباشر",
    },
    certificates: {
      eyebrow: "الشهادات",
      heading: "التعلّم والتطور.",
      subtitle:
        "التعلّم المستمر جزء من العقلية الهندسية — بعض البرامج المكتملة.",
      credential: "شهادة مهنية",
    },
    contact: {
      eyebrow: "تواصل",
      heading: "لنبنِ شيئاً ذا معنى.",
      description:
        "للتعاون أو المشاريع أو التواصل المهني، لا تتردد في التواصل.",
      emailAria: "أرسل بريداً إلكترونياً إلى أحمد عبدالسلام نصار",
      whatsappAria: "راسل أحمد عبدالسلام نصار على واتساب",
      linkedinAria: "تواصل مع أحمد عبدالسلام نصار على LinkedIn",
      fallback: "تفضّل رسالة مباشرة؟ تواصل معي عبر LinkedIn.",
      orLinkedIn: "أو تواصل عبر LinkedIn",
    },
    footer: {
      rights: (year) => `© ${year} أحمد عبدالسلام نصار. جميع الحقوق محفوظة.`,
    },
    language: {
      label: "اللغة",
      switchTo: "التبديل إلى الإنجليزية",
      en: "الإنجليزية",
      ar: "العربية",
    },
  },
};
