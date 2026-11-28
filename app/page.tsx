import { Header } from "@/components/layout/header";
import { ProfileHero } from "@/components/home/profile-hero";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { AboutSection } from "@/components/about/about-section";
import { SkillList } from "@/components/skills/skill-list";
import { ContactSection } from "@/components/contact/contact-section";
import { SiteFooter } from "@/components/layout/site-footer";

export default function Home() {
  return <><Header /><main id="main-content"><ProfileHero /><AboutSection /><ProjectGallery /><SkillList /><ContactSection /></main><SiteFooter /></>;
}
