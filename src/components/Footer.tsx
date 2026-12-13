import { Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_INFO, createWhatsAppUrl } from '../data/restaurantData';
import '../styles/footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = createWhatsAppUrl(
    'Halo Rumah Makan Serasa, saya ingin menghubungi Anda.'
  );

  return (
    <footer className="footer">
      <div className="page-container footer__inner">
        <div className="footer__grid">
          {/* Brand Summary */}
          <div className="footer__brand-col">
            <a
              href="#beranda"
              className="footer__brand"
            >
              {RESTAURANT_INFO.name}
            </a>
            <p className="footer__about">
              Sajian masakan Indonesia rumahan dengan bahan segar pilihan, cita rasa
              autentik, serta suasana bersantap yang hangat dan nyaman.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="footer__nav-col">
            <h3 className="footer__heading">
              Navigasi Cepat
            </h3>
            <ul className="footer__nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="footer__link"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="footer__contact-col">
            <h3 className="footer__heading">
              Informasi Kontak
            </h3>
            <ul className="footer__contact-list">
              <li className="footer__contact-item footer__contact-item--top">
                <MapPin className="footer__contact-icon footer__contact-icon--top" />
                <span>
                  {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
                </span>
              </li>
              <li className="footer__contact-item">
                <MessageCircle className="footer__contact-icon" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link tabular-nums"
                >
                  {RESTAURANT_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="footer__contact-item">
                <Mail className="footer__contact-icon" />
                <span>{RESTAURANT_INFO.email}</span>
              </li>
              <li className="footer__contact-item">
                <Instagram className="footer__contact-icon" />
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__link"
                >
                  {RESTAURANT_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear} {RESTAURANT_INFO.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>{RESTAURANT_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
