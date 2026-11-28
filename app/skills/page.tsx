import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { SkillList } from "@/components/skills/skill-list";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = { title: "Skill | Zaast.ID", description: "Keahlian dan perangkat kerja Muhammad Faza Qowamudin." };

export default function Page() {
  return <><Header /><main id="main-content"><SkillList standalone /></main><SiteFooter /></>;
}
