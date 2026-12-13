import { Flame, HeartHandshake, Leaf, ShieldCheck, Wallet } from 'lucide-react';
import { ADVANTAGES, AdvantageItem, KITCHEN_IMAGE } from '../data/restaurantData';
import { FoodImage } from './FoodImage';
import '../styles/advantages.css';

function renderAdvantageIcon(icon: AdvantageItem['icon']) {
  const iconClass = 'advantages__icon';
  switch (icon) {
    case 'leaf':
      return <Leaf className={iconClass} strokeWidth={1.75} />;
    case 'flame':
      return <Flame className={iconClass} strokeWidth={1.75} />;
    case 'wallet':
      return <Wallet className={iconClass} strokeWidth={1.75} />;
    case 'handshake':
      return <HeartHandshake className={iconClass} strokeWidth={1.75} />;
    case 'shield':
      return <ShieldCheck className={iconClass} strokeWidth={1.75} />;
  }
}

export function AdvantagesSection() {
  return (
    <section
      id="keunggulan"
      className="section advantages"
    >
      <div className="page-container">
        <div className="advantages__grid">
          {/* Sticky Editorial Left Column */}
          <div className="advantages__intro">
            <p className="section-eyebrow">
              Keunggulan Kami
            </p>
            <h2 className="section-title advantages__title">
              Mengapa Pelanggan Memilih Rumah Makan Serasa
            </h2>
            <p className="section-lead advantages__lead">
              Setiap detail dari dapur hingga meja makan kami jaga konsistensinya agar
              pengalaman bersantap Anda selalu memuaskan.
            </p>

            <div className="img-frame advantages__photo">
              <FoodImage
                src={KITCHEN_IMAGE}
                alt="Proses penyajian hidangan hangat langsung dari dapur Rumah Makan Serasa"
                fallbackLabel="Dapur Rumah Makan Serasa"
                className="img-cover"
              />
            </div>
          </div>

          {/* Numbered Editorial Pillars List */}
          <div className="advantages__list">
            {ADVANTAGES.map((item) => (
              <div
                key={item.number}
                className="advantages__item"
              >
                <span className="advantages__number">
                  {item.number}.
                </span>

                <div className="advantages__body">
                  <div className="advantages__heading">
                    {renderAdvantageIcon(item.icon)}
                    <h3 className="advantages__item-title">
                      {item.title}
                    </h3>
                  </div>
                  <p className="advantages__item-text">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
