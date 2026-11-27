/**
 * Central content configuration.
 * ------------------------------------------------------------
 * Edit this file to update the website. No UI component contains
 * hard-coded personal content.
 *
 * كل المحتوى قابل للتعديل من هذا الملف فقط.
 * الحقول النصية ثنائية اللغة: { en: "...", ar: "..." }
 */

export type Locale = "en" | "ar";

/** A string that exists in both supported languages. */
export type LocalizedString = Record<Locale, string>;

export type SocialPlatform =
  | "linkedin"
  | "github"
  | "youtube"
  | "facebook"
  | "instagram"
  | "tiktok"
  | "soundcloud"
  | "sarhne"
  | "whatsapp";

export interface SocialAccount {
  id: SocialPlatform;
  label: string;
  url: string;
  handle?: string;
}

export type ProjectCategory = "Software" | "Engineering" | "Business";

export interface ProjectItem {
  id: string;
  title: LocalizedString;
  /** Short monogram used by the generated placeholder artwork. */
  monogram: string;
  category: ProjectCategory;
  type: LocalizedString;
  description: LocalizedString;
  tags: string[];
  status: LocalizedString;
  /** Optional real screenshot, e.g. "/projects/sitevault.webp". */
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  verifyUrl?: string;
}

export interface FocusArea {
  icon: "systems" | "software" | "product";
  title: LocalizedString;
  description: LocalizedString;
}

export interface SiteConfig {
  name: LocalizedString;
  logoText: string;
  title: LocalizedString;
  bio: LocalizedString;
  location: LocalizedString;
  profileImage: string;
  seo: {
    title: string;
    description: string;
    titleAr: string;
    descriptionAr: string;
    /** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://your-app.vercel.app). */
    siteUrl?: string;
  };
  contact: {
    /** Add a real email to activate the "Send an email" button. */
    email: string;
    /** International phone number, digits only. Takes priority over the username. */
    whatsappPhone: string;
    /** WhatsApp username link format: https://wa.me/<username> */
    whatsappUsername: string;
  };
  socials: SocialAccount[];
  about: {
    heading: LocalizedString;
    description: LocalizedString;
    focus: FocusArea[];
    skills: string[];
  };
  projects: ProjectItem[];
  certificates: CertificateItem[];
}

const WHATSAPP_USERNAME = "ahmednassar_officiall";

export const siteConfig: SiteConfig = {
  name: {
    en: "AHMED ABDELSALAM NASSAR",
    ar: "أحمد عبدالسلام نصار",
  },
  logoText: "AAN",
  title: {
    en: "Communication Engineer | Software Developer",
    ar: "مهندس اتصالات | مطور برمجيات",
  },
  bio: {
    en: "I’m a Communication Engineering student interested in building useful digital products, exploring software development, and connecting engineering with modern technology.",
    ar: "أنا طالب في هندسة الاتصالات، مهتم ببناء منتجات رقمية مفيدة، واستكشاف تطوير البرمجيات، وربط الهندسة بالتقنيات الحديثة.",
  },
  location: {
    en: "Egypt",
    ar: "مصر",
  },
  profileImage: "/profile/profile.jpg",
  seo: {
    title: "Ahmed Abdelsalam Nassar | Communication Engineer & Software Developer",
    description:
      "Explore Ahmed Abdelsalam Nassar's personal portfolio, engineering interests, software projects, business initiatives, and professional connections.",
    titleAr: "أحمد عبدالسلام نصار | مهندس اتصالات ومطور برمجيات",
    descriptionAr:
      "استكشف الموقع الشخصي لأحمد عبدالسلام نصار: الاهتمامات الهندسية، المشاريع البرمجية، المبادرات التجارية، والروابط المهنية.",
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",
  },
  contact: {
    // TODO: add your real email to activate the email button.
    email: "",
    // TODO (optional): add your WhatsApp number in international format, digits only.
    whatsappPhone: "",
    whatsappUsername: WHATSAPP_USERNAME,
  },
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/ahmed-nassaar/",
      handle: "ahmed-nassaar",
    },
    {
      id: "youtube",
      label: "YouTube",
      url: "https://www.youtube.com/@ahmednassar5230",
      handle: "@ahmednassar5230",
    },
    {
      id: "facebook",
      label: "Facebook",
      url: "https://www.facebook.com/A7MED.NSSAR",
      handle: "A7MED.NSSAR",
    },
    {
      id: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/ahmednassar_officiall",
      handle: "@ahmednassar_officiall",
    },
    {
      id: "tiktok",
      label: "TikTok",
      url: "https://www.tiktok.com/@a7med.nssar",
      handle: "@a7med.nssar",
    },
    {
      id: "soundcloud",
      label: "SoundCloud",
      url: "https://soundcloud.com/ahmed-nassar-575038547",
      handle: "ahmed-nassar",
    },
    {
      id: "sarhne",
      label: "Sarhne",
      url: "https://sarhne.sarahah.pro/115342034373660251536",
      handle: "Anonymous message",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      url: `https://wa.me/${WHATSAPP_USERNAME}`,
      handle: `@${WHATSAPP_USERNAME}`,
    },
  ],
  about: {
    heading: {
      en: "Engineering mindset. Digital curiosity.",
      ar: "عقلية هندسية. فضول رقمي.",
    },
    description: {
      en: "I’m interested in the space where communication systems, software, and practical problem-solving meet. I enjoy turning ideas into useful digital experiences and continuously developing my technical skills.",
      ar: "أهتم بالمساحة التي تلتقي فيها أنظمة الاتصالات والبرمجيات وحل المشكلات العملية. أستمتع بتحويل الأفكار إلى تجارب رقمية مفيدة، وأطوّر مهاراتي التقنية باستمرار.",
    },
    focus: [
      {
        icon: "systems",
        title: {
          en: "Communication systems",
          ar: "أنظمة الاتصالات",
        },
        description: {
          en: "An engineering foundation in networks, signals, and systems.",
          ar: "أساس هندسي في الشبكات والإشارات والأنظمة.",
        },
      },
      {
        icon: "software",
        title: {
          en: "Software development",
          ar: "تطوير البرمجيات",
        },
        description: {
          en: "Building modern, maintainable web interfaces and applications.",
          ar: "بناء واجهات وتطبيقات ويب حديثة وقابلة للصيانة.",
        },
      },
      {
        icon: "product",
        title: {
          en: "Digital products",
          ar: "منتجات رقمية",
        },
        description: {
          en: "Turning ideas into focused, practical experiences.",
          ar: "تحويل الأفكار إلى تجارب عملية واضحة التركيز.",
        },
      },
    ],
    skills: [
      "Communication Engineering",
      "Web Development",
      "TypeScript",
      "React",
      "Next.js",
      "Linux",
      "Cloud & DevOps",
      "Docker",
      "Git",
    ],
  },
  projects: [
    {
      id: "sitevault",
      title: { en: "SiteVault", ar: "SiteVault" },
      monogram: "SV",
      category: "Software",
      type: { en: "Chrome Extension", ar: "إضافة Chrome" },
      description: {
        en: "A Chrome New Tab experience for organizing saved websites, shortcuts, and useful links in one focused workspace.",
        ar: "تجربة صفحة تبويب جديدة في Chrome لتنظيم المواقع المحفوظة والاختصارات والروابط المفيدة في مساحة عمل واحدة مركّزة.",
      },
      tags: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Zustand",
        "Manifest V3",
      ],
      status: { en: "Personal project", ar: "مشروع شخصي" },
      // image: "/projects/sitevault.webp",
      liveUrl: "",
    },
    {
      id: "online-coaching-platform",
      title: {
        en: "Online Coaching Platform",
        ar: "منصة تدريب أونلاين",
      },
      monogram: "CP",
      category: "Software",
      type: { en: "Web Application", ar: "تطبيق ويب" },
      description: {
        en: "A digital coaching experience with trainee dashboards, workout plans, nutrition guidance, progress tracking, and coach communication.",
        ar: "تجربة تدريب رقمية تشمل لوحات تحكم للمتدربين، وخطط تمارين وتغذية، ومتابعة التقدم، والتواصل مع المدرب.",
      },
      tags: [
        "Trainee Dashboard",
        "Workout Plans",
        "Nutrition Plans",
        "Progress Tracking",
        "Coach Follow-up",
        "Telegram Bot",
      ],
      status: { en: "Client project", ar: "مشروع عميل" },
      // image: "/projects/coaching.webp",
      liveUrl: "https://hossamcoach.fit",
    },
    {
      id: "nh-properties",
      title: { en: "N&H Properties", ar: "N&H Properties" },
      monogram: "NH",
      category: "Business",
      type: { en: "Real Estate Platform", ar: "منصة عقارية" },
      description: {
        en: "A real-estate marketplace concept focused on property discovery, structured listings, and a scalable digital experience.",
        ar: "فكرة سوق عقاري تركّز على اكتشاف العقارات، والقوائم المنظمة، وتجربة رقمية قابلة للتوسع.",
      },
      tags: ["Next.js", "TypeScript", "Supabase"],
      status: { en: "In development", ar: "قيد التطوير" },
      // image: "/projects/nh-properties.webp",
      liveUrl: "",
    },
    {
      id: "smart-irrigation-system",
      title: {
        en: "Smart Irrigation System",
        ar: "نظام ري ذكي",
      },
      monogram: "IR",
      category: "Engineering",
      type: {
        en: "IoT Academic Project",
        ar: "مشروع أكاديمي — إنترنت الأشياء",
      },
      description: {
        en: "An academic research and simulation-oriented concept for an IoT-based smart irrigation system using sensors, automation, and Firebase connectivity.",
        ar: "مفهوم أكاديمي بحثي قائم على المحاكاة لنظام ري ذكي يعتمد على إنترنت الأشياء، باستخدام المستشعرات والأتمتة واتصال Firebase.",
      },
      tags: ["IoT", "Sensors", "Firebase", "Automation"],
      status: { en: "Academic project", ar: "مشروع أكاديمي" },
      // image: "/projects/smart-irrigation.webp",
      liveUrl: "",
    },
    {
      id: "cellular-network-simulator",
      title: {
        en: "Cellular Network Simulator",
        ar: "محاكي الشبكات الخلوية",
      },
      monogram: "CN",
      category: "Engineering",
      type: {
        en: "Telecommunications Simulation",
        ar: "محاكاة اتصالات",
      },
      description: {
        en: "A learning-focused simulator concept for exploring cellular network planning, frequency reuse, and network performance indicators.",
        ar: "مفهوم محاكي تعليمي لاستكشاف تخطيط الشبكات الخلوية، وإعادة استخدام الترددات، ومؤشرات أداء الشبكة.",
      },
      tags: [
        "Cellular Networks",
        "Frequency Reuse",
        "SIR",
        "Coverage",
        "Network Planning",
      ],
      status: { en: "Concept / Development", ar: "فكرة / قيد التطوير" },
      // image: "/projects/cellular-simulator.webp",
      liveUrl: "",
    },
    {
      id: "perfect-media-medical-marketing",
      title: {
        en: "Perfect Media for Medical Marketing",
        ar: "Perfect Media للتسويق الطبي",
      },
      monogram: "PM",
      category: "Business",
      type: { en: "Medical Marketing", ar: "تسويق طبي" },
      description: {
        en: "A medical marketing initiative supporting doctors and healthcare providers with digital presence and patient acquisition campaigns.",
        ar: "مبادرة تسويق طبي تدعم الأطباء ومقدمي الرعاية الصحية بالحضور الرقمي وحملات جذب المرضى.",
      },
      tags: [
        "Medical Marketing",
        "Digital Branding",
        "Social Media",
        "Advertising",
      ],
      status: { en: "Business initiative", ar: "مبادرة تجارية" },
      // image: "/projects/medical-marketing.webp",
      liveUrl: "https://pmm360.com",
    },
  ],
  certificates: [
    {
      id: "ibm-devops",
      title: "IBM Introduction to DevOps",
      issuer: "IBM",
      platform: "Coursera",
      // verifyUrl: "https://coursera.org/verify/...",
    },
    {
      id: "ibm-cloud",
      title: "IBM Introduction to Cloud Computing",
      issuer: "IBM",
      platform: "Coursera",
      // verifyUrl: "https://coursera.org/verify/...",
    },
  ],
};

/** Build a WhatsApp link from a phone number (preferred) or a username. */
export function getWhatsAppUrl(
  phone?: string,
  username?: string
): string | null {
  const digits = (phone ?? "").replace(/\D/g, "");
  if (digits.length >= 8) {
    return `https://wa.me/${digits}`;
  }

  const handle = (username ?? "").trim().replace(/^@/, "");
  if (!handle) return null;

  return `https://wa.me/${encodeURIComponent(handle)}`;
}

/** Only expose links that are real, absolute URLs. */
export function isExternalUrl(url?: string): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

/**
 * Resolve the public site URL.
 * Priority: NEXT_PUBLIC_SITE_URL → Vercel production/preview URL → "".
 */
export function getSiteUrl(): string {
  const explicit = siteConfig.seo.siteUrl?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) {
    const host = vercel
      .replace(/^https?:\/\//i, "")
      .replace(/\/$/, "");
    return `https://${host}`;
  }

  return "";
}

/** Pick the current language from a localized value. */
export function localize(value: LocalizedString, locale: Locale): string {
  return value[locale] ?? value.en;
}
