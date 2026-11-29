import type { LocalizedString } from "@/types";

export const profile = {
  name: {
    en: "Rawan Albalushi",
    ar: "روان البلوشية",
  } satisfies LocalizedString,
  fullName: {
    en: "Rawan Hassan Abbas Albalushi",
    ar: "روان حسن عباس البلوشية",
  } satisfies LocalizedString,
  title: {
    en: "Software Quality Assurance Engineer",
    ar: "مسؤولة جودة البرمجيات",
  } satisfies LocalizedString,
  tagline: {
    en: "I build and test web and mobile applications, from requirements to release.",
    ar: "أطوّر تطبيقات الويب والهاتف وأختبرها، من تحليل المتطلبات حتى الإطلاق.",
  } satisfies LocalizedString,
  email: "rawan.albaloushi1@gmail.com",
  phone: "+968 96339559",
  phoneHref: "tel:+96896339559",
  location: {
    en: "Sultanate of Oman",
    ar: "سلطنة عُمان",
  } satisfies LocalizedString,
  cv: {
    en: "/Rawan_Albalushi_CV_English.pdf",
    ar: "/Rawan_Albalushi_CV_Arabic.pdf",
  } satisfies LocalizedString,
  cvAvailable: true,
};

export const focusAreas: LocalizedString[] = [
  {
    en: "Software Quality Assurance",
    ar: "ضمان جودة البرمجيات",
  },
  {
    en: "Backend Development with Laravel",
    ar: "تطوير الأنظمة الخلفية باستخدام Laravel",
  },
  {
    en: "Web & Mobile Applications",
    ar: "تطبيقات الويب والهاتف",
  },
  {
    en: "Requirements & System Analysis",
    ar: "تحليل المتطلبات والأنظمة",
  },
  {
    en: "REST API Testing",
    ar: "اختبار واجهات REST API",
  },
  {
    en: "Business Analysis",
    ar: "تحليل الأعمال",
  },
];
