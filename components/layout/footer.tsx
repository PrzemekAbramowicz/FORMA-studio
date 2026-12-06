import Link from "@/components/ui/site-link";
import { navigation } from "@/data/studio";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Architektura i wnętrza
              <br />
              Warszawa, Polska
            </p>
          </div>
          <nav aria-label="Nawigacja w stopce">
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="footer-contact">
            <p className="eyebrow">Kontakt demonstracyjny</p>
            <p>kontakt@forma-studio.example</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} FORMA Studio · Fikcyjna pracownia i projekty demonstracyjne
          </p>
          <Link href="/polityka-prywatnosci/">Polityka prywatności</Link>
        </div>
      </div>
    </footer>
  );
}
