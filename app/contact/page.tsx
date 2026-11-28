import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { ContactSection } from "@/components/contact/contact-section";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = { title: "Kontak | Zaast.ID", description: "Hubungi Muhammad Faza Qowamudin untuk berdiskusi dan berkolaborasi." };

export default function Page() {
  return <><Header /><main id="main-content"><ContactSection standalone /></main><SiteFooter /></>;
}
