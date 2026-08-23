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
      en: "Graduated with a GPA of 3.71 / 4.00 (Excellent), with a focus on software engineering.",
      ar: "تخرجت بمعدل 3.71 / 4.00 (امتياز)، مع التركيز على هندسة البرمجيات.",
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
      en: "Awarded for a smart healthcare application for diabetes and blood pressure monitoring, with preliminary diagnosis capabilities.",
      ar: "مُنحت عن تطبيق ذكي لمتابعة مرضى السكري وضغط الدم، مع إمكانيات للتشخيص الأولي ومتابعة المرضى.",
    },
  },
];
