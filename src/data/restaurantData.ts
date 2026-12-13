export type MenuCategory = 'Semua' | 'Sayuran' | 'Nasi' | 'Lauk' | 'Ikan' | 'Mie' | 'Minuman';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'Semua'>;
  price: number;
  formattedPrice: string;
  description: string;
  image: string;
  isSignature?: boolean;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
  icon: 'leaf' | 'flame' | 'wallet' | 'handshake' | 'shield';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Suasana' | 'Hidangan' | 'Minuman';
  caption: string;
  image: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  context: string;
  rating: number;
  comment: string;
}

export interface OperatingHour {
  days: string;
  hours: string;
  note?: string;
}

/**
 * Konfigurasi Bisnis Rumah Makan Serasa
 * Silakan sesuaikan nomor WhatsApp, alamat, dan tautan media sosial di bawah ini.
 */
export const RESTAURANT_INFO = {
  name: 'RUMAH MAKAN SERASA',
  shortName: 'Serasa',
  tagline: 'Kuliner Nusantara Hangat & Elegan',
  // Gunakan format internasional tanpa tanda '+' atau spasi, contoh: 6281234567890
  whatsappNumber: '6281282829295',
  whatsappDisplay: '+62 812-8282-9295',
  email: 'halo@rumahmakanserasa.id',
  instagramHandle: '@rumahmakanserasa',
  instagramUrl: 'https://instagram.com',
  addressLine1: 'Perum GTSI, Jl. gatramasraya',
  addressLine2: 'Purwokerto, Jawa Tengah, Perum GTSI, Jl. gatramasraya',
  googleMapsUrl:
    'https://maps.app.goo.gl/hR7fkS5jpnaWz9GG7',
  googleMapsDirectionsUrl:
    'https://maps.app.goo.gl/hR7fkS5jpnaWz9GG7',
  operatingHours: [
    { days: 'Senin – Kamis', hours: '07.00 – 21.30 WIB' },
    { days: 'Jumat', hours: '07.00 – 21.30 WIB', note: 'Tutup sementara 11.45 – 12.45' },
    { days: 'Sabtu – Minggu', hours: '07.00 – 21.30 WIB' },
  ] as OperatingHour[],
};

export function createWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT_INFO.whatsappNumber}?text=${encoded}`;
}

export function createMenuOrderMessage(item: MenuItem): string {
  return `Halo Rumah Makan Serasa, saya ingin memesan:\n- Menu: ${item.name} (${item.formattedPrice})\n- Jumlah: 1 porsi\n\nMohon konfirmasi ketersediaan dan estimasi penyajiannya. Terima kasih.`;
}

export const NAV_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang Kami' },
  { id: 'menu', label: 'Menu' },
  { id: 'keunggulan', label: 'Keunggulan' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'testimoni', label: 'Testimoni' },
  { id: 'lokasi', label: 'Lokasi' },
  { id: 'kontak', label: 'Kontak' },
] as const;

export const HERO_IMAGE = '/src/assets/images/hero_serasa_feast_1795278642404.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_serasa_interior_1795278642212.jpg';
export const KITCHEN_IMAGE = '/src/assets/images/gallery_suasana_sajian_1795278642377.jpg';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua', 'Sayuran', 'Nasi', 'Lauk', 'Ikan', 'Mie', 'Minuman',
];

/** Daftar menu disesuaikan dengan papan menu Warung Serasa pada foto. */
export const MENU_ITEMS: MenuItem[] = [
  { id: 'sayur-prasmanan', name: 'Sayur Prasmanan', category: 'Sayuran', price: 3000, formattedPrice: 'Rp 3.000', description: 'Pilihan sayuran rumahan yang disajikan secara prasmanan.', image: '/src/assets/images/Sayur Prasmanan.jpg' },
  { id: 'cah-kangkung', name: 'Cah Kangkung', category: 'Sayuran', price: 7000, formattedPrice: 'Rp 7.000', description: 'Tumis kangkung dengan bumbu sederhana yang gurih.', image: '/src/assets/images/Cah Kangkung.jpg' },
  { id: 'sayur-genjer', name: 'Sayur Genjer', category: 'Sayuran', price: 7000, formattedPrice: 'Rp 7.000', description: 'Olahan sayur genjer dengan bumbu tumis rumahan.', image: '/src/assets/images/Sayur Genjer.jpg' },
  { id: 'sayur-tauge', name: 'Sayur Tauge', category: 'Sayuran', price: 3000, formattedPrice: 'Rp 3.000', description: 'Tauge segar yang dimasak sebagai lauk sayuran.', image: '/src/assets/images/Sayur Tauge.jpg' },
  { id: 'nasi-putih', name: 'Nasi Putih', category: 'Nasi', price: 6000, formattedPrice: 'Rp 6.000', description: 'Nasi putih hangat sebagai pelengkap hidangan.', image: '/src/assets/images/Nasi Putih.jpg' },
  { id: 'nasi-sayur', name: 'Nasi + Sayur', category: 'Nasi', price: 4000, formattedPrice: 'Rp 4.000', description: 'Paket nasi dengan pilihan sayur prasmanan.', image: '/src/assets/images/Nasi + Sayur.jpg' },
  { id: 'telor', name: 'Telor', category: 'Lauk', price: 4000, formattedPrice: 'Rp 4.000', description: 'Telur sebagai tambahan lauk untuk menemani nasi.', image: '/src/assets/images/Telor.jpg' },
  { id: 'gorengan', name: 'Gorengan', category: 'Lauk', price: 1000, formattedPrice: 'Rp 1.000', description: 'Gorengan hangat untuk camilan atau pelengkap makan.', image: '/src/assets/images/Gorengan.jpg' },
  { id: 'ayam-goreng-ori-biasa', name: 'Ayam Goreng Ori + Biasa', category: 'Lauk', price: 8000, formattedPrice: 'Rp 8.000', description: 'Ayam goreng original dengan bumbu gurih untuk lauk nasi.', image: '/src/assets/images/Ayam Goreng Ori + Biasa.jpg' },
  { id: 'ayam-goreng-kampung', name: 'Ayam Goreng Kampung', category: 'Lauk', price: 16000, formattedPrice: 'Rp 16.000', description: 'Ayam kampung yang digoreng dengan bumbu gurih.', image: '/src/assets/images/Ayam Goreng Kampung.jpg' },
  { id: 'bebek', name: 'Bebek', category: 'Lauk', price: 24000, formattedPrice: 'Rp 24.000', description: 'Olahan daging bebek berbumbu sebagai lauk utama.', image: '/src/assets/images/Bebek.jpg' },
  { id: 'ayam-crispy-ori', name: 'Ayam Crispy Ori', category: 'Lauk', price: 0, formattedPrice: 'Harga tidak terbaca', description: 'Ayam goreng berbalut tepung renyah dengan rasa original. Harga pada foto tertutup stiker.', image: '/src/assets/images/Ayam Crispy Ori + Biasa.jpg' },
  { id: 'ayam-crispy-geprek', name: 'Ayam Crispy Geprek', category: 'Lauk', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ayam crispy yang digeprek dan disajikan dengan sambal.', image: '/src/assets/images/Ayam Crispy Geprek.jpg' },
  { id: 'kepala', name: 'Kepala', category: 'Lauk', price: 3000, formattedPrice: 'Rp 3.000', description: 'Pilihan lauk bagian kepala, dimasak dengan bumbu gurih.', image: '/src/assets/images/Kepala.jpg' },
  { id: 'ati', name: 'Ati', category: 'Lauk', price: 4000, formattedPrice: 'Rp 4.000', description: 'Ati berbumbu sebagai lauk tambahan.', image: '/src/assets/images/Ati.jpg' },
  { id: 'usus', name: 'Usus', category: 'Lauk', price: 4000, formattedPrice: 'Rp 4.000', description: 'Usus yang diolah dengan bumbu gurih.', image: '/src/assets/images/Usus.jpg' },
  { id: 'ikan-asin', name: 'Ikan Asin', category: 'Ikan', price: 7000, formattedPrice: 'Rp 7.000', description: 'Ikan asin yang digoreng sebagai pelengkap nasi dan sayur.', image: '/src/assets/images/Ikan Asin.jpg' },
  { id: 'ikan-lele', name: 'Ikan Lele', category: 'Ikan', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ikan lele goreng dengan bumbu sederhana.', image: '/src/assets/images/Ikan Lele.jpg' },
  { id: 'ikan-nila', name: 'Ikan Nila', category: 'Ikan', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ikan nila yang diolah sebagai lauk utama.', image: '/src/assets/images/Ikan Nila.jpg' },
  { id: 'ikan-bawal', name: 'Ikan Bawal', category: 'Ikan', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ikan bawal goreng berbumbu gurih.', image: '/src/assets/images/Ikan Bawal.jpg' },
  { id: 'bandeng-goreng', name: 'Bandeng Goreng', category: 'Ikan', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ikan bandeng yang digoreng hingga matang.', image: '/src/assets/images/Bandeng Goreng.jpg' },
  { id: 'kembung-goreng', name: 'Kembung Goreng', category: 'Ikan', price: 9000, formattedPrice: 'Rp 9.000', description: 'Ikan kembung goreng sebagai lauk pendamping nasi.', image: '/src/assets/images/Kembung Goreng.jpg' },
  { id: 'nasi-goreng-biasa', name: 'Nasi Goreng Biasa', category: 'Nasi', price: 11000, formattedPrice: 'Rp 11.000', description: 'Nasi goreng dengan bumbu gurih khas rumahan.', image: '/src/assets/images/Nasi Goreng Biasa.jpg' },
  { id: 'nasi-goreng-ayam', name: 'Nasi Goreng Ayam', category: 'Nasi', price: 12000, formattedPrice: 'Rp 12.000', description: 'Nasi goreng dengan tambahan ayam.', image: '/src/assets/images/Nasi Goreng Ayam.jpg' },
  { id: 'nasi-goreng-bakso', name: 'Nasi Goreng Bakso', category: 'Nasi', price: 12000, formattedPrice: 'Rp 12.000', description: 'Nasi goreng dengan tambahan potongan bakso.', image: '/src/assets/images/Nasi Goreng Bakso.jpg' },
  { id: 'nasi-goreng-sosis', name: 'Nasi Goreng Sosis', category: 'Nasi', price: 12000, formattedPrice: 'Rp 12.000', description: 'Nasi goreng dengan tambahan sosis.', image: '/src/assets/images/Nasgor Sosis.jpg' },
  { id: 'bakmi-kuah', name: 'Bakmi Kuah', category: 'Mie', price: 12000, formattedPrice: 'Rp 12.000', description: 'Bakmi yang disajikan dengan kuah hangat.', image: '/src/assets/images/Bakmi Kuah.jpg' },
  { id: 'bakmi-goreng', name: 'Bakmi Goreng', category: 'Mie', price: 12000, formattedPrice: 'Rp 12.000', description: 'Bakmi yang ditumis dengan bumbu gurih.', image: '/src/assets/images/Bakmi Goreng.jpg' },
  { id: 'usus-geprek', name: 'Usus Geprek', category: 'Lauk', price: 7000, formattedPrice: 'Rp 7.000', description: 'Olahan usus dengan sambal geprek.', image: '/src/assets/images/Usus Geprek.jpg' },
  { id: 'teh-tawar', name: 'Teh Tawar', category: 'Minuman', price: 1000, formattedPrice: 'Rp 1.000', description: 'Teh hangat atau dingin tanpa tambahan gula.', image: '/src/assets/images/Teh Tawar.jpg' },
  { id: 'es-teh-panas', name: 'Es Teh / Panas', category: 'Minuman', price: 3000, formattedPrice: 'Rp 3.000', description: 'Teh manis yang dapat disajikan dingin atau panas.', image: '/src/assets/images/Es Teh.jpg' },
  { id: 'lemon-tea', name: 'Lemon Tea', category: 'Minuman', price: 5000, formattedPrice: 'Rp 5.000', description: 'Minuman teh dengan rasa lemon yang segar.', image: '/src/assets/images/Lemon Tea.jpg' },
  { id: 'kopi-hitam', name: 'Kopi Hitam / Es', category: 'Minuman', price: 5000, formattedPrice: 'Rp 5.000', description: 'Kopi hitam yang tersedia dalam pilihan panas atau es.', image: '/src/assets/images/Kopi Hitam  Es.jpg' },
  { id: 'susu', name: 'Susu Panas / Es', category: 'Minuman', price: 5000, formattedPrice: 'Rp 5.000', description: 'Susu yang dapat dinikmati hangat atau dingin.', image: '/src/assets/images/Susu Panas  Es.jpg' },
  { id: 'jeruk', name: 'Jeruk Panas / Es', category: 'Minuman', price: 5000, formattedPrice: 'Rp 5.000', description: 'Minuman jeruk segar, tersedia panas atau dingin.', image: '/src/assets/images/Jeruk Panas  Es.jpg' },
  { id: 'dawet-kelincian', name: 'Dawet Kekinian', category: 'Minuman', price: 8000, formattedPrice: 'Rp 8.000', description: 'Minuman dawet manis dan segar.', image: '/src/assets/images/Dawet Kekinian.jpg' },
  { id: 'es-milo', name: 'Es Milo', category: 'Minuman', price: 6000, formattedPrice: 'Rp 6.000', description: 'Minuman Milo dingin yang manis dan menyegarkan.', image: '/src/assets/images/Es Milo.jpg' },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Bahan Makanan Berkualitas',
    description:
      'Sayuran segar, protein pilihan, dan rempah-rempah utuh didatangkan setiap pagi sebelum dapur mulai beroperasi.',
    icon: 'leaf',
  },
  {
    number: '02',
    title: 'Cita Rasa yang Khas',
    description:
      'Setiap bumbu diulek dan dimasak perlahan mengikuti resep turun-temurun untuk menghasilkan rasa yang konsisten dan berkesan.',
    icon: 'flame',
  },
  {
    number: '03',
    title: 'Harga Bersahabat',
    description:
      'Porsi mengenyangkan dan kualitas hidangan terjaga dengan penawaran harga yang ramah untuk santap harian maupun acara keluarga.',
    icon: 'wallet',
  },
  {
    number: '04',
    title: 'Pelayanan Ramah',
    description:
      'Tim pramusaji kami siap menyambut setiap tamu dengan hangat, sigap membantu pemesanan, baik makan di tempat maupun bawa pulang.',
    icon: 'handshake',
  },
  {
    number: '05',
    title: 'Kebersihan & Kenyamanan Tempat',
    description:
      'Area makan yang lapang, pencahayaan alami, sirkulasi udara baik, serta standar kebersihan dapur yang selalu kami jaga.',
    icon: 'shield',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-interior',
    title: 'Ruang Makan Utama',
    category: 'Suasana',
    caption: 'Meja kayu jati dan pencahayaan hangat untuk bersantap nyaman bersama keluarga maupun kolega.',
    image: ABOUT_IMAGE,
    featured: true,
  },
  {
    id: 'gal-feast',
    title: 'Meja Sajian Nusantara',
    category: 'Hidangan',
    caption: 'Rangkaian hidangan spesial Rumah Makan Serasa yang siap dinikmati selagi hangat.',
    image: HERO_IMAGE,
  },
  {
    id: 'gal-dapur',
    title: 'Penyajian dari Dapur Hangat',
    category: 'Suasana',
    caption: 'Setiap piring diracik dan ditata langsung saat pesanan diterima agar kesegaran rasa tetap terjaga.',
    image: KITCHEN_IMAGE,
  },
  {
    id: 'gal-ayam-bakar',
    title: 'Ayam Bakar Serasa',
    category: 'Hidangan',
    caption: 'Karbonisasi arang yang harum berpadu dengan bumbu kecap manis rempah khas dapur kami.',
    image: '/src/assets/images/menu_ayam_bakar_1795278642232.jpg',
  },
  {
    id: 'gal-ikan-bakar',
    title: 'Ikan Bakar Bumbu Kecap',
    category: 'Hidangan',
    caption: 'Ikan bakar utuh dengan irisan bawang merah segar, cabai rawit, dan perasan jeruk nipis.',
    image: '/src/assets/images/menu_ikan_bakar_1795278687997.jpg',
    featured: true,
  },
  {
    id: 'gal-soto',
    title: 'Soto Ayam Hangat',
    category: 'Hidangan',
    caption: 'Kaldu rempah kunyit yang ringan namun kaya rasa untuk santap siang maupun malam.',
    image: '/src/assets/images/menu_soto_ayam_1795278641517.jpg',
  },
  {
    id: 'gal-es-teh',
    title: 'Es Teh Manis Melati',
    category: 'Minuman',
    caption: 'Kesegaran aroma teh melati asli sebagai pelengkap santapan gurih dan pedas.',
    image: '/src/assets/images/menu_es_teh_manis_1795278643367.jpg',
  },
];

/**
 * Contoh Konten Testimoni Pelanggan
 * Dapat diganti dengan ulasan pelanggan asli Rumah Makan Serasa.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testi-1',
    name: 'Rendra Pratama',
    context: 'Contoh Ulasan · Makan Siang Keluarga',
    rating: 5,
    comment:
      'Ayam Bakar Serasa dan sambalnya punya rasa yang pas—manis gurih dengan aroma bakaran yang harum. Suasana tempatnya juga bersih dan nyaman untuk kumpul keluarga.',
  },
  {
    id: 'testi-2',
    name: 'Nadira Kusuma',
    context: 'Contoh Ulasan · Pesanan Bawa Pulang',
    rating: 5,
    comment:
      'Pesan Nasi Goreng Spesial dan Soto Ayam lewat WhatsApp sangat praktis. Kemasan rapi, porsi memuaskan, dan rasa bumbunya konsisten hangatnya.',
  },
  {
    id: 'testi-3',
    name: 'Budi Santoso',
    context: 'Contoh Ulasan · Pelanggan Tetap',
    rating: 5,
    comment:
      'Harga bersahabat dengan kualitas bahan yang terasa segar. Es Teh Manisnya wangi melati dan pelayanannya selalu ramah sejak pertama datang.',
  },
];
