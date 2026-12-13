import { ABOUT_IMAGE } from '../data/restaurantData';
import { FoodImage } from './FoodImage';
import '../styles/about.css';

export function AboutSection() {
  return (
    <section id="tentang" className="section about">
      <div className="page-container">
        <div className="about__grid">
          {/* Photo Column */}
          <div className="about__photo-col">
            <div className="img-frame about__photo">
              <FoodImage
                src={ABOUT_IMAGE}
                alt="Suasana interior ruang makan Rumah Makan Serasa yang hangat dan tertata rapi"
                fallbackLabel="Interior Rumah Makan Serasa"
                className="img-cover"
              />
            </div>
            <p className="about__caption">
              Ruang bersantap bernuansa kayu jati dan pencahayaan alami untuk kenyamanan setiap tamu.
            </p>
          </div>

          {/* Story Column */}
          <div className="about__story-col">
            <p className="section-eyebrow about__eyebrow">
              Tentang Kami
            </p>
            <h2 className="section-title about__title">
              Racikan Bumbu Tradisional, Kenyamanan Ruang Modern.
            </h2>

            <div className="about__text">
              <p>
                Rumah Makan Serasa lahir dari kerinduan akan masakan rumahan Nusantara yang
                jujur dalam rasa—diolah dari rempah segar, tanpa jalan pintas, dan disajikan
                dengan penuh perhatian pada setiap piringnya.
              </p>
              <p>
                Kami memadukan kehangatan dapur keluarga dengan tata ruang modern yang bersih
                dan tenang, menjadikan Serasa tempat yang pas untuk santap siang harian, jamuan
                rekan kerja, hingga makan malam bersama orang-orang terdekat.
              </p>
            </div>

            <div className="about__values">
              <div>
                <h3 className="about__value-title">
                  Bumbu Segar
                </h3>
                <p className="about__value-text">
                  Rempah diolah segar setiap hari sebelum dapur dibuka.
                </p>
              </div>
              <div>
                <h3 className="about__value-title">
                  Sajian Hangat
                </h3>
                <p className="about__value-text">
                  Dimasak dan dibakar langsung saat pesanan masuk.
                </p>
              </div>
              <div>
                <h3 className="about__value-title">
                  Layanan Tulus
                </h3>
                <p className="about__value-text">
                  Ramah bagi keluarga, pekerja, dan tamu dari berbagai kalangan.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
