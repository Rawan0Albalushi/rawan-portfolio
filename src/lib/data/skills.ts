import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "quality",
    title: {
      en: "Quality & Testing",
      ar: "الجودة والاختبار",
    },
    items: [
      { en: "Manual Testing", ar: "الاختبار اليدوي" },
      { en: "Functional Testing", ar: "الاختبار الوظيفي" },
      { en: "Smoke Testing", ar: "اختبار التحقّق السريع" },
      { en: "API Testing", ar: "اختبار واجهات البرمجة" },
      { en: "User Acceptance Testing (UAT)", ar: "اختبار قبول المستخدم" },
      { en: "Test Planning", ar: "تخطيط الاختبار" },
      { en: "Test Case & Scenario Design", ar: "تصميم حالات وسيناريوهات الاختبار" },
      { en: "Bug Reporting & Tracking", ar: "توثيق وتتبع الأخطاء" },
      { en: "Software Validation", ar: "التحقق من البرمجيات" },
      { en: "Requirements Analysis", ar: "تحليل المتطلبات" },
    ],
  },
  {
    id: "development",
    title: {
      en: "Programming & Frameworks",
      ar: "البرمجة وأطر العمل",
    },
    items: [
      { en: "PHP", ar: "PHP" },
      { en: "JavaScript", ar: "JavaScript" },
      { en: "Dart", ar: "Dart" },
      { en: "Java / C# / C++", ar: "Java / C# / C++" },
      { en: "SQL · HTML · CSS", ar: "SQL · HTML · CSS" },
      { en: "Laravel", ar: "Laravel" },
      { en: "Flutter", ar: "Flutter" },
      { en: "React", ar: "React" },
      { en: "Tailwind CSS", ar: "Tailwind CSS" },
      { en: "REST APIs", ar: "REST APIs" },
    ],
  },
  {
    id: "tools",
    title: {
      en: "Databases & Tools",
      ar: "قواعد البيانات والأدوات",
    },
    items: [
      { en: "MySQL", ar: "MySQL" },
      { en: "SQL Server", ar: "SQL Server" },
      { en: "Git & GitHub", ar: "Git و GitHub" },
      { en: "Postman", ar: "Postman" },
      { en: "Android Studio", ar: "Android Studio" },
      { en: "Visual Studio Code", ar: "Visual Studio Code" },
      { en: "Cursor AI", ar: "Cursor AI" },
      { en: "Claude", ar: "Claude" },
    ],
  },
  {
    id: "competencies",
    title: {
      en: "Analysis & Competencies",
      ar: "التحليل والمهارات الأساسية",
    },
    items: [
      { en: "Business Analysis", ar: "تحليل الأعمال" },
      { en: "System Analysis", ar: "تحليل الأنظمة" },
      { en: "Problem Solving", ar: "حل المشكلات" },
      { en: "Analytical Thinking", ar: "التفكير التحليلي" },
      { en: "Communication", ar: "التواصل" },
      { en: "Time Management", ar: "إدارة الوقت" },
      { en: "Leadership", ar: "القيادة" },
      { en: "Continuous Learning", ar: "التعلم المستمر" },
      { en: "Arabic — Native", ar: "العربية — اللغة الأم" },
      { en: "English — Professional Working Proficiency", ar: "الإنجليزية — مستوى مهني في بيئة العمل" },
    ],
  },
];
