
import { FormEvent, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Send,
} from 'lucide-react';
import { RESTAURANT_INFO, createWhatsAppUrl } from '../data/restaurantData';
import '../styles/location-contact.css';

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

export function LocationContactSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  const [submittedData, setSubmittedData] = useState<{
    name: string;
    phone: string;
    message: string;
  } | null>(null);

  // Menyalin alamat
  const handleCopyAddress = async () => {
    const fullAddress = `${RESTAURANT_INFO.addressLine1}, ${RESTAURANT_INFO.addressLine2}`;

    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  // Validasi formulir
  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name =
        'Mohon masukkan nama lengkap Anda (minimal 2 huruf).';
    }

    if (!/^(\+62|62|0)[0-9]{8,13}$/.test(cleanedPhone)) {
      nextErrors.phone =
        'Masukkan nomor telepon atau WhatsApp yang valid (contoh: 081234567890).';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Mohon tuliskan pesan atau pesanan Anda minimal 10 karakter.';
    }

    return nextErrors;
  };

  // Mengirim formulir
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    setSubmittedData({
      name: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });

    setName('');
    setPhone('');
    setMessage('');
  };

  // WhatsApp langsung
  const directWhatsAppUrl = createWhatsAppUrl(
    'Halo Rumah Makan Serasa, saya ingin menghubungi tim Anda untuk informasi layanan atau reservasi.'
  );

  // WhatsApp dari formulir
  const submittedWhatsAppUrl = submittedData
    ? createWhatsAppUrl(
        `Halo Rumah Makan Serasa,\nNama: ${submittedData.name}\nNo. HP: ${submittedData.phone}\nPesan: ${submittedData.message}`
      )
    : directWhatsAppUrl;

  // Alamat untuk pencarian peta
  const mapAddress = `${RESTAURANT_INFO.addressLine1}, ${RESTAURANT_INFO.addressLine2}`;

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    mapAddress
  )}&output=embed`;

  return (
    <div className="location-contact">

      {/* Section 8: Lokasi dan Jam Operasional */}
      <section id="lokasi" className="section">
        <div className="page-container">

          <div className="location__intro">
            <p className="section-eyebrow">
              Lokasi &amp; Jam Operasional
            </p>

            <h2 className="section-title">
              Kunjungi Rumah Makan Serasa
            </h2>

            <p className="section-lead location__lead">
              Kami siap menyambut kedatangan Anda untuk santap
              di tempat maupun pengambilan pesanan. Informasi
              alamat di bawah ini dapat disesuaikan dengan lokasi
              asli usaha Anda.
            </p>
          </div>

          <div className="location__grid">

            {/* Address & Operating Hours Card */}
            <div className="location-card">

              <div className="location-card__details">

                {/* Address */}
                <div>
                  <div className="location-card__label">
                    <MapPin className="location-card__icon" />
                    <span>Alamat Rumah Makan</span>
                  </div>

                  <p className="location-card__address">
                    {RESTAURANT_INFO.addressLine1}
                  </p>

                  <p className="location-card__address-detail">
                    {RESTAURANT_INFO.addressLine2}
                  </p>
                </div>

                {/* Operating Hours */}
                <div className="location-card__hours">
                  <div className="location-card__label location-card__label--hours">
                    <Clock className="location-card__icon" />
                    <span>Jam Operasional</span>
                  </div>

                  <dl className="hours-list">
                    {RESTAURANT_INFO.operatingHours.map((slot) => (
                      <div
                        key={slot.days}
                        className="hours-list__row"
                      >
                        <div>
                          <dt className="hours-list__days">
                            {slot.days}
                          </dt>

                          {slot.note && (
                            <dd className="hours-list__note">
                              {slot.note}
                            </dd>
                          )}
                        </div>

                        <dd className="hours-list__time">
                          {slot.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="location-card__actions">

                <a
                  href={RESTAURANT_INFO.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-btn location-btn--primary"
                >
                  <Navigation className="location-btn__icon" />
                  <span>Petunjuk Arah</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="location-btn location-btn--outline"
                >
                  {copiedAddress ? (
                    <>
                      <Check className="location-btn__icon location-btn__icon--accent" />
                      <span>Alamat Disalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="location-btn__icon location-btn__icon--muted" />
                      <span>Salin Alamat</span>
                    </>
                  )}
                </button>

              </div>
            </div>

            {/* Interactive Google Maps */}
            <div className="map-frame">

              <div className="map-frame__body">
                <iframe
                  title="Peta Lokasi Rumah Makan Serasa"
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="map-frame__iframe"
                />
              </div>

              <div className="map-frame__footer">
                <span className="map-frame__note">
                  Peta lokasi Rumah Makan Serasa.
                  Gunakan tombol di bawah untuk petunjuk arah.
                </span>

                <a
                  href={RESTAURANT_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-frame__link"
                >
                  <span>Buka Google Maps</span>
                  <ExternalLink className="contact__channel-link-icon" />
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Section 9: Kontak dan Pemesanan */}
      <section
        id="kontak"
        className="section contact"
      >
        <div className="page-container">

          <div className="contact__grid">

            {/* Contact Channels Column */}
            <div className="contact__info">

              <p className="section-eyebrow">
                Kontak &amp; Pemesanan
              </p>

              <h2 className="section-title contact__title">
                Pesan Hidangan atau Reservasi Meja
              </h2>

              <p className="section-lead contact__lead">
                Untuk pemesanan cepat, katering acara keluarga,
                atau reservasi tempat, hubungi kami langsung
                melalui WhatsApp atau kirimkan pesan lewat formulir.
              </p>

              <div className="contact__channels">

                {/* WhatsApp */}
                <div className="contact__channel">
                  <MessageCircle className="contact__channel-icon" />

                  <div>
                    <p className="contact__channel-label">
                      WhatsApp Pemesanan
                    </p>

                    <p className="contact__channel-value tabular-nums">
                      {RESTAURANT_INFO.whatsappDisplay}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="contact__channel">
                  <Mail className="contact__channel-icon" />

                  <div>
                    <p className="contact__channel-label">
                      Email Resmi
                    </p>

                    <p className="contact__channel-value">
                      {RESTAURANT_INFO.email}
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <div className="contact__channel">
                  <Instagram className="contact__channel-icon" />

                  <div>
                    <p className="contact__channel-label">
                      Media Sosial
                    </p>

                    <a
                      href={RESTAURANT_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__channel-link"
                    >
                      <span>
                        {RESTAURANT_INFO.instagramHandle}
                      </span>

                      <ExternalLink className="contact__channel-link-icon" />
                    </a>
                  </div>
                </div>

              </div>

              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__whatsapp"
              >
                <MessageCircle className="contact__whatsapp-icon" />
                <span>Chat via WhatsApp Sekarang</span>
              </a>

            </div>

            {/* Validated Contact Form Column */}
            <div className="contact-form-card">

              <h3 className="contact-form-card__title">
                Kirim Pesan kepada Kami
              </h3>

              <p className="contact-form-card__lead">
                Isi formulir di bawah ini untuk pertanyaan menu,
                pesanan jumlah besar, atau saran layanan.
              </p>

              {submittedData ? (

                <div
                  role="status"
                  className="form-success"
                >

                  <div className="form-success__header">
                    <span className="form-success__badge">
                      <Check className="form-success__badge-icon" />
                    </span>

                    <h4 className="form-success__title">
                      Terima kasih, {submittedData.name}
                    </h4>
                  </div>

                  <p className="form-success__text">
                    Pesan Anda telah kami catat. Untuk respons
                    lebih cepat dari kasir atau admin dapur kami,
                    Anda juga dapat langsung meneruskan pesan ini
                    ke WhatsApp.
                  </p>

                  <div className="location-card__actions">

                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="location-btn location-btn--primary"
                    >
                      <MessageCircle className="contact__whatsapp-icon" />
                      <span>Teruskan ke WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="location-btn location-btn--outline"
                    >
                      Kirim Pesan Lain
                    </button>

                  </div>
                </div>

              ) : (

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="contact-form"
                >

                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="form-label"
                    >
                      Nama Lengkap
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);

                        if (errors.name) {
                          setErrors((prev) => ({
                            ...prev,
                            name: undefined,
                          }));
                        }
                      }}
                      placeholder="Masukkan nama Anda"
                      aria-invalid={Boolean(errors.name)}
                      className={`form-input form-input--single ${
                        errors.name ? 'form-input--error' : ''
                      }`}
                    />

                    {errors.name && (
                      <p role="alert" className="form-error">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="form-label"
                    >
                      Nomor Telepon / WhatsApp
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);

                        if (errors.phone) {
                          setErrors((prev) => ({
                            ...prev,
                            phone: undefined,
                          }));
                        }
                      }}
                      placeholder="Contoh: 081234567890"
                      aria-invalid={Boolean(errors.phone)}
                      className={`form-input form-input--single ${
                        errors.phone ? 'form-input--error' : ''
                      }`}
                    />

                    {errors.phone && (
                      <p role="alert" className="form-error">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="form-label"
                    >
                      Pesan atau Detail Pesanan
                    </label>

                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);

                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder="Tuliskan pertanyaan, rencana reservasi, atau menu yang ingin dipesan..."
                      aria-invalid={Boolean(errors.message)}
                      className={`form-input form-input--textarea ${
                        errors.message ? 'form-input--error' : ''
                      }`}
                    />

                    {errors.message && (
                      <p role="alert" className="form-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="form-submit"
                  >
                    <Send className="form-submit__icon" />
                    <span>Kirim Pesan</span>
                  </button>

                </form>

              )}

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
