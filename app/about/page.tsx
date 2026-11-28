import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { AboutSection } from "@/components/about/about-section";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = { title: "Tentang Saya | Zaast.ID", description: "Profil, pendidikan, dan perjalanan Muhammad Faza Qowamudin." };

export default function Page() {
  return <><Header /><main id="main-content"><AboutSection standalone /></main><SiteFooter /></>;
}
