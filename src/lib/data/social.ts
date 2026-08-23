import type { SocialLink } from "@/types";
import { profile } from "./profile";

export const socialLinks: SocialLink[] = [
  {
    id: "email",
    label: { en: "Email", ar: "البريد الإلكتروني" },
    href: `mailto:${profile.email}`,
  },
  {
    id: "phone",
    label: { en: "Phone", ar: "الهاتف" },
    href: profile.phoneHref,
  },
];
