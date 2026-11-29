import type { Achievement } from "@/types";

export const achievements: Achievement[] = [
  {
    id: "degree",
    title: {
      en: "BSc (Honours) in Computer Science — Software Engineering",
      ar: "بكالوريوس العلوم (مع مرتبة الشرف) في علوم الحاسب الآلي — هندسة البرمجيات",
    },
    issuer: {
      en: "Muscat College",
      ar: "كلية مسقط",
    },
    year: "2021",
    description: {
      en: "Graduated with a GPA of 3.71 / 4.00 (Excellent).",
      ar: "تخرّجت بمعدل تراكمي 3.71 من 4.00 بتقدير امتياز.",
    },
  },
  {
    id: "graduation-award",
    title: {
      en: "Best Graduation Project",
      ar: "جائزة أفضل مشروع تخرج",
    },
    issuer: {
      en: "Muscat College",
      ar: "كلية مسقط",
    },
    year: "2021",
    description: {
      en: "Awarded for a smart healthcare app that monitors diabetes and blood pressure, with preliminary diagnosis features.",
      ar: "عن تطبيق صحي ذكي لمتابعة مرضى السكري وضغط الدم، يتضمّن خصائص للتشخيص الأولي ومتابعة المرضى.",
    },
  },
];
