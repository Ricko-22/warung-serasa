import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';
import '../styles/testimonials.css';

export function TestimonialsSection() {
  return (
    <section
      id="testimoni"
      className="section testimonials"
    >
      <div className="page-container">
        <div className="testimonials__header">
          <div className="testimonials__heading">
            <p className="section-eyebrow">
              Testimoni Pelanggan
            </p>
            <h2 className="section-title">
              Cerita Hangat dari Meja Makan Serasa
            </h2>
          </div>
          <p className="testimonials__note">
            Konten ulasan di bawah ini merupakan contoh tata letak yang dapat diganti
            dengan testimoni asli pelanggan Anda.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="testimonial-card"
            >
              <div>
                <div className="testimonial-card__top">
                  <div
                    className="testimonial-card__stars"
                    aria-label={`Rating ${item.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={index}
                        className="testimonial-card__star"
                      />
                    ))}
                  </div>
                  <Quote
                    aria-hidden="true"
                    className="testimonial-card__quote-icon"
                    strokeWidth={1.75}
                  />
                </div>

                <blockquote className="testimonial-card__comment">
                  &ldquo;{item.comment}&rdquo;
                </blockquote>
              </div>

              <div className="testimonial-card__author">
                <p className="testimonial-card__name">
                  {item.name}
                </p>
                <p className="testimonial-card__context">{item.context}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
