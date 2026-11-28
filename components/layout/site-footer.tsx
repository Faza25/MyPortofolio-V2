import { profile } from "@/data/home";
import { UiIcon } from "@/components/ui/ui-icon";
import { SocialIcon } from "@/components/ui/social-icon";
import { PageMotion } from "@/components/motion/page-motion";

const footerLinks = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Proyek", href: "/#proyek" },
  { label: "Skill", href: "/#skill" },
  { label: "Kontak", href: "/#kontak" },
] as const;

export function SiteFooter() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="page-container">
        <div className="footer-columns">
          <div className="footer-identity">
            <a className="wordmark footer-wordmark" href="/#beranda" aria-label="Zaast.ID — kembali ke beranda">
              <span className="brand-symbol" aria-hidden="true">z.</span>
              Zaast<span className="brand-dot">.ID</span>
            </a>
            <p className="footer-role">{profile.status}</p>
            <p className="footer-description">{profile.introduction}</p>
          </div>

          <nav className="footer-navigation" aria-labelledby="footer-navigation-title">
            <h2 id="footer-navigation-title" className="footer-heading">Navigasi</h2>
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}<UiIcon name="arrow-up-right" /></a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-connect">
            <h2 id="footer-connect-title" className="footer-heading">Terhubung</h2>
            <ul className="footer-socials" aria-labelledby="footer-connect-title">
              {profile.socialLinks.map((social) => (
                <li key={social.platform}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={`Buka ${social.platform} di tab baru`}>
                    <span className="footer-social-icon"><SocialIcon platform={social.platform} /></span>
                    {social.platform}
                    <UiIcon name="arrow-up-right" className="footer-external-icon" />
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${profile.contact.email}`}>
                  <span className="footer-social-icon"><UiIcon name="mail" /></span>
                  Email
                  <UiIcon name="arrow-up-right" className="footer-external-icon" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">© {new Date().getFullYear()} {profile.name}.</p>
          <div className="footer-controls">
            <PageMotion />
            <a className="back-to-top" href="#main-content">Kembali ke atas <UiIcon name="arrow-up" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
