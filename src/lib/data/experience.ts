import type { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "maksab",
    company: {
      en: "Maksab",
      ar: "مكسب",
    },
    role: {
      en: "Software Quality Assurance Engineer & Software Developer",
      ar: "مسؤولة جودة البرمجيات ومبرمجة",
    },
    period: {
      en: "March 2025 — Present",
      ar: "مارس 2025 — حتى الآن",
    },
    location: {
      en: "Sultanate of Oman",
      ar: "سلطنة عُمان",
    },
    description: {
      en: "I work on both quality assurance and development for Maksab's web and mobile products, from analyzing requirements and building backend services to checking new features before they go live.",
      ar: "أعمل على ضمان الجودة والتطوير معاً في منتجات مكسب على الويب والهاتف، من تحليل المتطلبات وبناء خدمات الأنظمة الخلفية إلى مراجعة الميزات الجديدة قبل إطلاقها.",
    },
    highlights: [
      {
        en: "Analyze business, functional, and system requirements, and validate business logic, workflows, and acceptance criteria.",
        ar: "تحليل متطلبات الأعمال والمتطلبات الوظيفية ومتطلبات النظام، ومراجعة منطق الأعمال ومسارات العمل ومعايير القبول.",
      },
      {
        en: "Develop and maintain backend services in Laravel, and contribute to the web and mobile apps.",
        ar: "تطوير خدمات الأنظمة الخلفية وصيانتها باستخدام Laravel، والمساهمة في تطوير تطبيقات الويب والهاتف.",
      },
      {
        en: "Run manual, functional, regression, smoke, and user acceptance testing, and test REST APIs in Postman.",
        ar: "تنفيذ الاختبارات اليدوية والوظيفية واختبارات الانحدار والتحقق السريع وقبول المستخدم (UAT)، واختبار واجهات REST API باستخدام Postman.",
      },
      {
        en: "Write test cases and scenarios, and report, track, and retest defects until each fix is verified.",
        ar: "كتابة حالات وسيناريوهات الاختبار، وتسجيل الأخطاء ومتابعتها وإعادة اختبارها حتى التحقق من إصلاحها.",
      },
      {
        en: "Review new features ahead of UAT and production releases, working with developers, product owners, and operations teams in an Agile/Scrum setup.",
        ar: "مراجعة الميزات الجديدة قبل اختبار القبول والإطلاق، بالتعاون مع فرق التطوير والمنتجات والعمليات ضمن منهجية Agile/Scrum.",
      },
    ],
    technologies: [
      "Laravel",
      "Flutter",
      "React",
      "PHP",
      "MySQL",
      "REST APIs",
      "Postman",
      "Git",
      "GitHub",
    ],
  },
  {
    id: "thawani",
    company: {
      en: "Thawani Pay LLC",
      ar: "Thawani Pay LLC",
    },
    role: {
      en: "Software Quality Assurance Engineer",
      ar: "مهندسة ضمان جودة البرمجيات",
    },
    period: {
      en: "January 2023 — February 2025",
      ar: "يناير 2023 — فبراير 2025",
    },
    location: {
      en: "Sultanate of Oman",
      ar: "سلطنة عُمان",
    },
    description: {
      en: "Handled test planning and functional testing for software projects in Agile teams, from reviewing requirements to verifying fixes and reporting results.",
      ar: "تولّيت تخطيط الاختبارات والاختبار الوظيفي لمشاريع برمجية ضمن فرق Agile، من مراجعة المتطلبات حتى التحقق من الإصلاحات ورفع تقارير النتائج.",
    },
    highlights: [
      {
        en: "Analyzed project requirements, reviewed technical documentation, and prepared test plans, cases, and scenarios.",
        ar: "تحليل متطلبات المشاريع ومراجعة الوثائق الفنية، وإعداد خطط الاختبار وحالاته وسيناريوهاته.",
      },
      {
        en: "Ran manual and functional tests and validated software against business requirements.",
        ar: "تنفيذ الاختبارات اليدوية والوظيفية، والتحقق من توافق الأنظمة مع متطلبات الأعمال.",
      },
      {
        en: "Identified, documented, and reported defects, then retested resolved issues to confirm each fix.",
        ar: "اكتشاف الأخطاء وتوثيقها والإبلاغ عنها، ثم إعادة اختبارها بعد الإصلاح للتأكد من معالجتها.",
      },
      {
        en: "Worked with cross-functional Agile teams, prepared test reports, and recommended improvements to software quality and workflows.",
        ar: "العمل مع فرق متعددة التخصصات ضمن Agile، وإعداد تقارير الاختبار، واقتراح تحسينات على جودة البرمجيات وسير العمل.",
      },
    ],
    technologies: ["Postman", "REST APIs", "Agile", "Manual Testing"],
  },
];
