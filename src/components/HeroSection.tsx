import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE, createWhatsAppUrl } from '../data/restaurantData';
import { FoodImage } from './FoodImage';
import '../styles/hero.css';

export function HeroSection() {
  const contactUrl = createWhatsAppUrl(
    'Halo Rumah Makan Serasa, saya ingin bertanya mengenai reservasi atau pemesanan hidangan.'
  );

  return (
    <section
      id="beranda"
      className="hero"
    >
      <div className="page-container hero__inner">
        <div className="hero__grid">
          {/* Left Editorial Column */}
          <div className="hero__content">
            <p className="hero__eyebrow">
              Kuliner Nusantara · Hangat &amp; Autentik
            </p>

            <h1 className="hero__title">
              Nikmati Hidangan Lezat, Hadirkan Rasa yang Berkesan.
            </h1>

            <p className="hero__lead">
              Rumah Makan Serasa menghadirkan sajian masakan Indonesia rumahan dengan
              racikan bumbu segar pilihan, ruang bersantap yang tenang, serta layanan
              pemesanan yang praktis langsung ke WhatsApp Anda.
            </p>

            <div className="hero__actions">
              <a
                href="#menu"
                className="hero__btn hero__btn--primary"
              >
                <span>Jelajahi Menu</span>
                <ArrowRight className="hero__btn-icon" />
              </a>

              <a
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__btn hero__btn--outline"
              >
                <MessageCircle className="hero__btn-icon hero__btn-icon--accent" />
                <span>Hubungi Kami</span>
              </a>
            </div>

            {/* Quiet Unboxed Editorial Details */}
            <div className="hero__facts">
              <div>
                <p className="hero__fact-label">Jam Buka</p>
                <p className="hero__fact-value tabular-nums">
                  10.00 – 22.00 WIB
                </p>
              </div>
              <div>
                <p className="hero__fact-label">Layanan</p>
                <p className="hero__fact-value">
                  Makan di Tempat &amp; Antar
                </p>
              </div>
              <div className="hero__fact--wide">
                <p className="hero__fact-label">Menu Andalan</p>
                <p className="hero__fact-value">
                  10 Hidangan Pilihan
                </p>
              </div>
            </div>
          </div>

          {/* Right Culinary Showcase Column */}
          <div className="hero__showcase">
            <div className="img-frame hero__photo">
              <FoodImage
                src={HERO_IMAGE}
                alt="Sajian lengkap hidangan Nusantara di meja kayu Rumah Makan Serasa"
                loading="eager"
                fallbackLabel="Meja Sajian Rumah Makan Serasa"
                className="img-cover"
              />
              <div
                aria-hidden="true"
                className="hero__photo-overlay"
              />
              <p className="hero__photo-caption">
                Hidangan hangat dari dapur Serasa — diracik segar setiap pesanan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
