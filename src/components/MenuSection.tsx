
import { useMemo, useState, type ChangeEvent } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';

import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategory,
  createMenuOrderMessage,
  createWhatsAppUrl,
} from '../data/restaurantData';

import { FoodImage } from './FoodImage';
import '../styles/menu.css';

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('Semua');

  const [searchQuery, setSearchQuery] = useState('');
  const [showAllMobile, setShowAllMobile] = useState(false);

  // Filter kategori dan pencarian
  const filteredMenu = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Semua' ||
        item.category === selectedCategory;

      const matchesSearch =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Reset filter
  const handleResetFilters = () => {
    setSelectedCategory('Semua');
    setSearchQuery('');
    setShowAllMobile(false);
  };

  // Ganti kategori
  const handleCategoryChange = (category: MenuCategory) => {
    setSelectedCategory(category);
    setShowAllMobile(false);
  };

  // Pencarian menu
  const handleSearchChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    setSearchQuery(event.target.value);
    setShowAllMobile(false);
  };

  return (
    <section id="menu" className="section menu">
      <div className="page-container">

        {/* Judul Menu */}
        <div className="menu__header">
          <div className="menu__heading">
            <p className="section-eyebrow">
              Daftar Menu Pilihan
            </p>

            <h2 className="section-title">
              Daftar Menu Warung Serasa
            </h2>

            <p className="section-lead menu__lead">
              Temukan pilihan makanan dan minuman Warung Serasa.
              Harga mengikuti daftar menu pada papan warung.
            </p>
          </div>

          <p className="menu__count">
            Menampilkan {filteredMenu.length} dari {MENU_ITEMS.length} menu
          </p>
        </div>

        {/* Filter Kategori dan Pencarian */}
        <div className="menu__toolbar">

          <div
            role="tablist"
            aria-label="Filter Kategori Menu"
            className="menu__tabs"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`menu__tab ${
                    isActive ? 'menu__tab--active' : ''
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Kolom Pencarian */}
          <div className="menu__search">
            <label
              htmlFor="menu-search"
              className="sr-only"
            >
              Cari nama menu atau bahan
            </label>

            <Search
              aria-hidden="true"
              className="menu__search-icon"
            />

            <input
              id="menu-search"
              name="menu-search"
              type="search"
              autoComplete="off"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Cari menu, misal: ayam, soto..."
              className="menu__search-input"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setShowAllMobile(false);
                }}
                aria-label="Hapus kata kunci pencarian"
                className="menu__search-clear"
              >
                <X className="menu__search-clear-icon" />
              </button>
            )}
          </div>
        </div>

        {/* Daftar Menu */}
        {filteredMenu.length === 0 ? (
          <div className="menu__empty">
            <p className="menu__empty-title">
              Menu yang Anda cari belum ditemukan
            </p>

            <p className="menu__empty-text">
              Tidak ada hidangan yang sesuai dengan kata kunci
              &ldquo;{searchQuery}&rdquo; pada kategori {selectedCategory}.
            </p>

            <button
              type="button"
              onClick={handleResetFilters}
              className="menu__empty-btn"
            >
              Tampilkan Semua Menu
            </button>
          </div>
        ) : (
          <>
            {/* Grid Menu */}
            <div
              className={`menu__grid ${
                showAllMobile ? 'menu__grid--expanded' : ''
              }`}
            >
              {filteredMenu.map((item) => {
                const orderUrl = createWhatsAppUrl(
                  createMenuOrderMessage(item)
                );

                return (
                  <article
                    key={item.id}
                    className="menu-card"
                  >
                    {/* Gambar Menu */}
                    <div className="menu-card__media">
                      <FoodImage
                        src={item.image}
                        alt={`${item.name} — hidangan Rumah Makan Serasa`}
                        fallbackLabel={item.name}
                        className="menu-card__image"
                      />
                    </div>

                    {/* Informasi Menu */}
                    <div className="menu-card__body">
                      <div className="menu-card__meta">
                        <span>{item.category}</span>

                        {item.isSignature && (
                          <>
                            <span aria-hidden="true">·</span>

                            <span className="menu-card__badge">
                              Menu Andalan
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="menu-card__title">
                        {item.name}
                      </h3>

                      <p className="menu-card__description">
                        {item.description}
                      </p>

                      {/* Harga dan Pemesanan */}
                      <div className="menu-card__footer">
                        <div>
                          <span className="menu-card__price-label">
                            Harga per porsi
                          </span>

                          <span className="menu-card__price">
                            {item.formattedPrice}
                          </span>
                        </div>

                        <a
                          href={orderUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="menu-card__order"
                        >
                          <MessageCircle className="menu-card__order-icon" />
                          <span>Pesan Sekarang</span>
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Tombol Lihat Semua */}
            {filteredMenu.length > 10 && (
              <div className="menu__mobile-more">
                <button
                  type="button"
                  className="menu__mobile-more-btn"
                  aria-expanded={showAllMobile}
                  onClick={() =>
                    setShowAllMobile((current) => !current)
                  }
                >
                  {showAllMobile
                    ? 'Tampilkan Lebih Sedikit'
                    : `Lihat Semua Menu (${filteredMenu.length})`}
                </button>
              </div>
            )}
          </>
        )}

        {/* Catatan */}
        <p className="menu__note">
          Catatan: Harga Ayam Crispy Ori tidak terbaca karena
          tertutup stiker pada foto. Silakan konfirmasi langsung
          ke warung.
        </p>

      </div>
    </section>
  );
}
