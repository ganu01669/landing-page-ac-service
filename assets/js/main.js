/**
 * SejukPro — Main JavaScript
 * Features:
 * 1. Bilingual Language Switcher (Bahasa Indonesia [default] <-> English)
 * 2. Sticky Navbar Scroll Effect & Mobile Menu Auto-Close
 * 3. Service / Pricing Card Quick Pre-selection
 * 4. Quick Booking Form Validation & Automatic WhatsApp Order Link Generator
 */

document.addEventListener('DOMContentLoaded', () => {
  const WHATSAPP_NUMBER = '6281234567890';

  /* ==========================================================================
     1. BILINGUAL TRANSLATION DICTIONARY (ID & EN)
     ========================================================================== */
  const translations = {
    id: {
      page_title: 'SejukPro — Jasa Service AC & Perawatan Rumah Profesional',
      page_desc:
        'SejukPro - Jasa service AC, cuci AC, isi freon, bongkar pasang, dan perawatan rumah profesional bergaransi 30 hari dengan teknisi tersertifikasi.',
      direct_wa_text:
        'Halo SejukPro, saya ingin konsultasi dan pesan layanan service AC.',

      // Accessibility labels
      nav_aria: 'Navigasi Utama',
      star_rating_aria: 'Rating 5 dari 5 bintang',
      floating_wa_label: 'Chat WhatsApp SejukPro',

      // Navbar
      nav_services: 'Layanan',
      nav_pricing: 'Harga',
      nav_testimonials: 'Testimoni',
      nav_faq: 'FAQ',
      nav_cta: 'Pesan Sekarang',

      // Hero Section
      hero_badge: 'Solusi Perawatan AC & Rumah Terpercaya #1',
      hero_title: 'AC Kembali Dingin Maksimal, Rumah Nyaman Tanpa Gerah',
      hero_subtitle:
        'Teknisi tersertifikasi siap datang hari ini untuk cuci AC, isi freon akurat, hingga perbaikan tuntas. Harga transparan tanpa biaya tersembunyi dan dilindungi garansi resmi 30 hari.',
      hero_cta_wa: 'Chat WhatsApp',
      hero_cta_price: 'Lihat Harga',
      hero_point_1: 'Datang Tepat Waktu',
      hero_point_2: 'Alat Kerja Lengkap & Bersih',
      hero_point_3: 'Buka Setiap Hari',
      hero_svg_title: 'Ilustrasi Unit AC Modern SejukPro',
      hero_visual_status: 'Teknisi Siaga di Area Anda',
      hero_visual_eta: 'Estimasi Tiba 45–60 Menit',
      hero_float_1_title: 'Garansi 30 Hari',
      hero_float_1_sub: 'Gratis kunjungan ulang',
      hero_float_2_title: 'Rating 4.9 / 5.0',
      hero_float_2_sub: 'Dari 4.800+ pelanggan',

      // Trust Bar
      trust_1_num: '4.800+',
      trust_1_label: 'Pelanggan Puas',
      trust_2_label: 'Teknisi Tersertifikasi',
      trust_3_num: '30 Hari',
      trust_3_label: 'Garansi Layanan',
      trust_4_num: '< 60 Menit',
      trust_4_label: 'Respon Cepat',

      // Services Section
      services_tag: 'Layanan Unggulan Kami',
      services_title: 'Perawatan AC & Rumah Lengkap dalam Satu Panggilan',
      services_subtitle:
        'Dikerjakan sesuai Standar Operasional Prosedur (SOP) menggunakan peralatan modern agar AC lebih awet, hemat listrik, dan udara di rumah tetap sehat.',
      srv_1_title: 'Cuci AC Menyeluruh',
      srv_1_desc:
        'Pembersihan unit indoor & outdoor, filter udara, sirip evaporator, dan saluran pembuangan menggunakan pompa tekanan terukur bebas cipratan kotor.',
      srv_2_title: 'Tambah / Isi Freon',
      srv_2_desc:
        'Pengukuran tekanan manifold transparan di depan pelanggan untuk pengisian refrigeran murni R32, R410A, maupun R22 agar hembusan kembali dingin menggigil.',
      srv_3_title: 'Bongkar Pasang AC',
      srv_3_desc:
        'Instalasi AC baru atau relokasi unit pindah rumah/kantor lengkap dengan vakum pipa standar pabrikan, penataan kabel rapi, dan tes kebocoran sambungan.',
      srv_4_title: 'Perbaikan & Maintenance',
      srv_4_desc:
        'Penanganan cepat AC bocor air di kamar, suara kasar, mati mendadak, ganti kapasitor/modul PCB, serta jadwal perawatan berkala hunian & tempat usaha.',
      srv_cta: 'Pesan Layanan',

      // Pricing Section
      pricing_tag: 'Harga Jujur & Transparan',
      pricing_title: 'Pilih Paket Perawatan Sesuai Kebutuhan Anda',
      pricing_subtitle:
        'Tanpa biaya siluman atau tambahan tiba-tiba di lokasi. Teknisi selalu mengonfirmasi estimasi tindakan sebelum pengerjaan dimulai.',
      pkg_unit: '/ unit',
      pkg_1_name: 'Paket Cuci Rutin',
      pkg_1_sub: 'Perawatan berkala AC Split 0.5 – 1 PK',
      pkg_1_feat_1: 'Cuci unit indoor & kondensor outdoor',
      pkg_1_feat_2: 'Pembersihan filter & semprot anti-bakteri',
      pkg_1_feat_3: 'Gratis cek tekanan freon & arus ampere',
      pkg_1_feat_4: 'Garansi bebas bocor air 14 hari',
      pkg_popular_badge: 'Paling Laris',
      pkg_2_name: 'Paket Dingin Maksimal',
      pkg_2_sub: 'Solusi komplit AC kurang dingin (0.5 – 1 PK)',
      pkg_2_feat_1: 'Cuci menyeluruh unit indoor & outdoor',
      pkg_2_feat_2: 'Tambah Freon murni R32 / R410A sesuai standar',
      pkg_2_feat_3: 'Flushing selang pembuangan anti-mampet',
      pkg_2_feat_4: 'Inspeksi komponen kelistrikan & sensor suhu',
      pkg_2_feat_5: 'Garansi penuh dingin & bocor 30 hari',
      pkg_3_name: 'Paket Bongkar Pasang',
      pkg_3_sub: 'Instalasi rapi standar pabrikan (0.5 – 1 PK)',
      pkg_3_feat_1: 'Jasa bongkar unit lama & pasang di titik baru',
      pkg_3_feat_2: 'Wajib vakum instalasi pipa agar kompresor awet',
      pkg_3_feat_3: 'Uji kebocoran flare & kerapian jalur drainase',
      pkg_3_feat_4: 'Garansi instalasi resmi 30 hari',
      pkg_btn_choose: 'Pilih Paket Ini',
      pkg_btn_popular: 'Pesan Paket Terlaris',
      pricing_note:
        '*Harga jasa berlaku untuk unit AC Split standar 0.5 – 1 PK (belum termasuk material pipa/bracket baru bila diperlukan). Tersedia diskon khusus untuk pencucian minimal 3 unit.',

      // Testimonials Section
      testi_tag: 'Kata Pelanggan Kami',
      testi_title: 'Dipercaya Ribuan Keluarga & Pelaku Usaha',
      testi_subtitle:
        'Kepuasan pelanggan adalah prioritas utama kami. Berikut pengalaman nyata mereka setelah menggunakan layanan SejukPro.',
      testi_1_quote:
        '“Teknisinya sopan banget, datang tepat waktu pakai seragam rapi dan bawa plastik pelindung lengkap jadi tembok kamar sama sekali nggak kotor. AC yang tadinya cuma keluar angin sekarang dingin lagi!”',
      testi_1_name: 'Ibu Ratna Sari',
      testi_1_area: 'Bintaro, Tangerang Selatan',
      testi_2_quote:
        '“Paling suka karena teknisi SejukPro jujur. Awalnya saya kira harus isi freon, ternyata dicek tekanannya masih penuh dan cuma kotor di evaporator. Jadi cuma bayar cuci rutin Rp75 ribu. Sangat amanah!”',
      testi_2_name: 'Bpk. Hendra Wijaya',
      testi_2_area: 'Tebet, Jakarta Selatan',
      testi_3_quote:
        '“Langganan buat perawatan 6 unit AC di ruko dan rumah. Admin WhatsApp responsif, penjadwalan gampang, nota digital jelas, dan beneran ada garansi 30 hari tanpa ribet.”',
      testi_3_area: 'Kelapa Gading, Jakarta Utara',

      // FAQ Section
      faq_tag: 'Tanya Jawab (FAQ)',
      faq_title: 'Pertanyaan yang Sering Diajukan',
      faq_subtitle:
        'Informasi lengkap seputar prosedur kunjungan, cakupan garansi, dan pembayaran layanan SejukPro.',
      faq_q1:
        'Apakah bisa pesan teknisi untuk datang di hari yang sama (same-day service)?',
      faq_a1:
        'Bisa! Untuk pemesanan sebelum pukul 15.00 WIB, tim teknisi terdekat kami siap dijadwalkan datang di hari yang sama selama slot masih tersedia. Kami beroperasi setiap hari Senin–Minggu termasuk tanggal merah.',
      faq_q2: 'Apa saja yang ditanggung dalam garansi layanan 30 hari?',
      faq_a2:
        'Garansi hingga 30 hari mencakup keluhan yang sama pasca-pengerjaan, seperti AC kembali meneteskan air (bocor drainase), suhu kurang dingin setelah paket isi freon, atau kendala pada titik sambungan instalasi. Kunjungan klaim garansi 100% gratis tanpa biaya transportasi.',
      faq_q3:
        'Bagaimana saya tahu AC saya benar-benar perlu ditambah freon atau tidak?',
      faq_a3:
        'Teknisi SejukPro wajib mengukur tekanan PSI dengan alat Manifold Gauge serta arus listrik dengan Tang Ampere secara terbuka di hadapan Anda. Pada kondisi normal tanpa kebocoran pipa, freon tidak akan habis sendiri dan cukup dilakukan cuci rutin.',
      faq_q4: 'Merk dan tipe AC apa saja yang bisa ditangani oleh SejukPro?',
      faq_a4:
        'Kami melayani seluruh merk AC populer di Indonesia (Daikin, Panasonic, Sharp, LG, Gree, Samsung, Mitsubishi, Midea, Aqua, Changhong, dll.) baik tipe Split Wall Standar, Low Watt, Inverter, hingga AC Cassette untuk kantor dan toko.',
      faq_q5:
        'Metode pembayaran apa saja yang tersedia setelah pengerjaan selesai?',
      faq_a5:
        'Pembayaran dilakukan setelah pekerjaan tuntas dan AC diuji bersama Anda. Kami menerima pembayaran tunai, transfer bank (BCA, Mandiri, BRI, BNI), serta QRIS semua e-wallet disertai nota digital resmi untuk klaim garansi.',

      // Quick Booking Form Section
      form_badge: 'Jadwalkan Kunjungan',
      form_title: 'Pesan Teknisi dalam Hitungan Detik',
      form_subtitle:
        'Isi formulir singkat di samping. Sistem kami akan menyusun detail pesanan otomatis dan menghubungkan Anda langsung ke WhatsApp Admin SejukPro.',
      form_benefit_1_title: 'Konfirmasi Jadwal Instan',
      form_benefit_1_desc: 'Admin membalas rata-rata kurang dari 5 menit',
      form_benefit_2_title: 'Bayar Setelah Selesai',
      form_benefit_2_desc: 'Tanpa uang muka (DP), aman dan bebas khawatir',
      form_benefit_3_title: 'Jangkauan Jabodetabek',
      form_benefit_3_desc:
        'Teknisi tersebar di Jakarta, Bogor, Depok, Tangerang, Bekasi',
      label_name: 'Nama Lengkap',
      ph_name: 'Contoh: Budi Santoso',
      err_name: 'Mohon isi nama lengkap Anda (minimal 3 karakter).',
      label_phone: 'Nomor WhatsApp Aktif',
      ph_phone: 'Contoh: 081234567890',
      err_phone: 'Masukkan nomor WhatsApp yang valid (9–15 digit angka).',
      label_service: 'Pilihan Layanan',
      opt_placeholder: '-- Pilih layanan yang dibutuhkan --',
      opt_srv_1: 'Cuci AC Rutin (Rp75.000 / unit)',
      opt_srv_2: 'Paket Dingin Maksimal — Cuci + Tambah Freon (Rp225.000)',
      opt_srv_3: 'Tambah / Isi Freon Saja (R32 / R410A / R22)',
      opt_srv_4: 'Bongkar Pasang AC (Rp350.000 / unit)',
      opt_srv_5: 'Perbaikan Kerusakan & Maintenance Rumah',
      err_service: 'Silakan pilih salah satu layanan terlebih dahulu.',
      label_address: 'Alamat Lengkap Kunjungan',
      ph_address:
        'Nama jalan, nomor rumah/blok, kelurahan, kecamatan, dan patokan lokasi...',
      err_address:
        'Mohon tuliskan alamat lengkap (minimal 10 karakter) agar teknisi mudah menemukan lokasi Anda.',
      form_submit_btn: 'Kirim Pesanan via WhatsApp',
      form_privacy_note:
        'Data Anda aman dan hanya digunakan untuk penjadwalan kunjungan teknisi SejukPro.',

      // Footer Section
      footer_about:
        'Mitra terpercaya perawatan AC dan kenyamanan rumah tangga maupun ruang usaha Anda. Mengutamakan kejujuran diagnosa, kerapian kerja, dan jaminan garansi resmi 30 hari.',
      footer_nav_title: 'Navigasi',
      footer_nav_home: 'Beranda',
      footer_hours_title: 'Jam Operasional',
      footer_days_1: 'Senin – Jumat',
      footer_time_1: '08.00 – 20.00 WIB',
      footer_days_2: 'Sabtu – Minggu & Libur',
      footer_time_2: '08.00 – 18.00 WIB',
      footer_open_badge: 'Buka Setiap Hari',
      footer_contact_title: 'Kantor & Kontak',
      footer_address:
        'Jl. Melati Raya No. 48, Kebayoran Baru, Jakarta Selatan 12160',
      footer_copyright:
        '© 2026 SejukPro Indonesia. Seluruh hak cipta dilindungi.',
      footer_tagline: 'Ahli Service AC & Perawatan Rumah Bergaransi',

      // Floating WhatsApp
      floating_wa_tooltip: 'Butuh Bantuan? Chat WA',
    },

    en: {
      page_title: 'SejukPro — Professional AC Service & Home Maintenance',
      page_desc:
        'SejukPro - Professional AC cleaning, freon refill, installation, repair, and home maintenance backed by a 30-day warranty and certified technicians.',
      direct_wa_text:
        'Hello SejukPro, I would like to consult and book an AC service.',

      // Accessibility labels
      nav_aria: 'Main Navigation',
      star_rating_aria: 'Rated 5 out of 5 stars',
      floating_wa_label: 'Chat with SejukPro on WhatsApp',

      // Navbar
      nav_services: 'Services',
      nav_pricing: 'Pricing',
      nav_testimonials: 'Testimonials',
      nav_faq: 'FAQ',
      nav_cta: 'Book Now',

      // Hero Section
      hero_badge: '#1 Trusted AC & Home Maintenance Partner',
      hero_title: 'Restore Peak AC Cooling, Keep Your Home Fresh & Comfortable',
      hero_subtitle:
        'Certified technicians ready for same-day AC cleaning, accurate freon top-ups, and thorough repairs. Transparent pricing with zero hidden fees, backed by our official 30-day warranty.',
      hero_cta_wa: 'Chat on WhatsApp',
      hero_cta_price: 'View Pricing',
      hero_point_1: 'On-Time Arrival',
      hero_point_2: 'Clean & Complete Equipment',
      hero_point_3: 'Open 7 Days a Week',
      hero_svg_title: 'SejukPro Modern Split AC Illustration',
      hero_visual_status: 'Technicians Standby in Your Area',
      hero_visual_eta: 'Estimated Arrival 45–60 Mins',
      hero_float_1_title: '30-Day Warranty',
      hero_float_1_sub: 'Free follow-up visit',
      hero_float_2_title: '4.9 / 5.0 Rating',
      hero_float_2_sub: 'From 4,800+ customers',

      // Trust Bar
      trust_1_num: '4,800+',
      trust_1_label: 'Happy Customers',
      trust_2_label: 'Certified Technicians',
      trust_3_num: '30 Days',
      trust_3_label: 'Service Warranty',
      trust_4_num: '< 60 Mins',
      trust_4_label: 'Fast Response',

      // Services Section
      services_tag: 'Our Core Services',
      services_title: 'Complete AC & Home Care in a Single Booking',
      services_subtitle:
        'Performed strictly according to Standard Operating Procedures (SOP) using modern tools to extend AC lifespan, save electricity, and keep indoor air healthy.',
      srv_1_title: 'Deep AC Cleaning',
      srv_1_desc:
        'Thorough washing of indoor & outdoor units, air filters, evaporator coils, and drain lines using calibrated pressure pumps with mess-free protective covers.',
      srv_2_title: 'Freon Top-Up & Refill',
      srv_2_desc:
        'Transparent manifold pressure check right in front of you for pure R32, R410A, or R22 refrigerant refills so your room cools rapidly again.',
      srv_3_title: 'Uninstall & Installation',
      srv_3_desc:
        'New AC installation or unit relocation for homes and offices, complete with factory-standard vacuuming, neat piping layout, and flare leak testing.',
      srv_4_title: 'Repair & Maintenance',
      srv_4_desc:
        'Fast troubleshooting for indoor water leaks, noisy units, sudden breakdowns, capacitor/PCB replacements, plus scheduled maintenance plans.',
      srv_cta: 'Book Service',

      // Pricing Section
      pricing_tag: 'Honest & Transparent Rates',
      pricing_title: 'Choose the Right Care Package for Your Needs',
      pricing_subtitle:
        'No hidden charges or surprise add-ons on site. Our technicians always confirm diagnosis and cost estimates before starting any work.',
      pkg_unit: '/ unit',
      pkg_1_name: 'Routine Wash Package',
      pkg_1_sub: 'Regular maintenance for 0.5 – 1 PK Split AC',
      pkg_1_feat_1: 'Indoor unit & outdoor condenser cleaning',
      pkg_1_feat_2: 'Filter wash & anti-bacterial spray treatment',
      pkg_1_feat_3: 'Free freon pressure & ampere current check',
      pkg_1_feat_4: '14-day water-leak-free warranty',
      pkg_popular_badge: 'Most Popular',
      pkg_2_name: 'Max Cooling Package',
      pkg_2_sub: 'Complete fix for weak cooling (0.5 – 1 PK)',
      pkg_2_feat_1: 'Deep cleaning of indoor & outdoor units',
      pkg_2_feat_2: 'Standard pure R32 / R410A Freon top-up',
      pkg_2_feat_3: 'Anti-clog drain line flushing',
      pkg_2_feat_4: 'Full electrical & temperature sensor inspection',
      pkg_2_feat_5: 'Full 30-day cooling & leak warranty',
      pkg_3_name: 'Install & Relocate Package',
      pkg_3_sub: 'Factory-standard neat installation (0.5 – 1 PK)',
      pkg_3_feat_1: 'Dismantle old unit & mount at new point',
      pkg_3_feat_2: 'Mandatory pipe vacuuming for compressor longevity',
      pkg_3_feat_3: 'Flare joint leak test & tidy drainage routing',
      pkg_3_feat_4: 'Official 30-day installation warranty',
      pkg_btn_choose: 'Select Package',
      pkg_btn_popular: 'Book Best Seller',
      pricing_note:
        '*Service rates apply to standard 0.5 – 1 PK Split AC units (excluding new copper pipes/brackets if required). Special multi-unit discount available for 3+ units.',

      // Testimonials Section
      testi_tag: 'Customer Stories',
      testi_title: 'Trusted by Thousands of Homes & Small Businesses',
      testi_subtitle:
        'Customer satisfaction is our top priority. Here is what homeowners and business owners say after booking SejukPro.',
      testi_1_quote:
        '“The technician was super polite, arrived right on time in a neat uniform, and used full protective covers so my bedroom wall stayed spotless. My AC blows ice-cold air again!”',
      testi_1_name: 'Mrs. Ratna Sari',
      testi_1_area: 'Bintaro, South Tangerang',
      testi_2_quote:
        '“What I appreciate most is SejukPro’s honesty. I thought I needed a freon refill, but the gauge showed pressure was full and it only needed an evaporator wash. Paid just Rp75k. Truly trustworthy!”',
      testi_2_name: 'Mr. Hendra Wijaya',
      testi_2_area: 'Tebet, South Jakarta',
      testi_3_quote:
        '“Our go-to team for maintaining 6 AC units across our shophouse and home. Responsive WhatsApp admin, easy scheduling, clear digital receipts, and a hassle-free 30-day warranty.”',
      testi_3_area: 'Kelapa Gading, North Jakarta',

      // FAQ Section
      faq_tag: 'Frequently Asked Questions',
      faq_title: 'Common Questions About Our Service',
      faq_subtitle:
        'Everything you need to know about booking visits, warranty coverage, and payment options at SejukPro.',
      faq_q1: 'Can I book a technician for a same-day visit?',
      faq_a1:
        'Yes! For bookings confirmed before 3:00 PM (WIB), our nearest technician team can visit on the very same day subject to slot availability. We operate Monday–Sunday, including public holidays.',
      faq_q2: 'What does the 30-day service warranty cover?',
      faq_a2:
        'Our up-to-30-day warranty covers recurring issues related to our work, such as water dripping from indoor drainage, insufficient cooling after a freon package, or installation joint issues. Warranty follow-up visits are 100% free with zero transport fees.',
      faq_q3: 'How do I know if my AC genuinely needs a freon refill?',
      faq_a3:
        'Every SejukPro technician measures PSI pressure with a Manifold Gauge and electrical current with a Clamp Meter transparently in front of you. Without pipe leaks, refrigerant does not run out on its own—routine cleaning is usually all you need.',
      faq_q4: 'Which AC brands and unit types do you service?',
      faq_a4:
        'We service all major AC brands in Indonesia (Daikin, Panasonic, Sharp, LG, Gree, Samsung, Mitsubishi, Midea, Aqua, Changhong, etc.) across Standard Split Wall, Low Watt, Inverter, and commercial Cassette units.',
      faq_q5: 'What payment methods are accepted after the job is done?',
      faq_a5:
        'Payment is only made once the job is completed and tested together with you. We accept cash, bank transfers (BCA, Mandiri, BRI, BNI), and QRIS for all e-wallets, complete with an official digital receipt for warranty claims.',

      // Quick Booking Form Section
      form_badge: 'Schedule a Visit',
      form_title: 'Book a Certified Technician in Seconds',
      form_subtitle:
        'Fill out this quick form. Our system automatically formats your booking summary and connects you straight to SejukPro’s WhatsApp Admin.',
      form_benefit_1_title: 'Instant Schedule Confirmation',
      form_benefit_1_desc: 'Admin replies in under 5 minutes on average',
      form_benefit_2_title: 'Pay After Completion',
      form_benefit_2_desc: 'Zero down payment required—safe and worry-free',
      form_benefit_3_title: 'Greater Jakarta Coverage',
      form_benefit_3_desc:
        'Technicians stationed across Jakarta, Bogor, Depok, Tangerang & Bekasi',
      label_name: 'Full Name',
      ph_name: 'e.g., Budi Santoso',
      err_name: 'Please enter your full name (at least 3 characters).',
      label_phone: 'Active WhatsApp Number',
      ph_phone: 'e.g., 081234567890',
      err_phone: 'Please enter a valid WhatsApp number (9–15 digits).',
      label_service: 'Select Service',
      opt_placeholder: '-- Choose the service you need --',
      opt_srv_1: 'Routine AC Cleaning (Rp75,000 / unit)',
      opt_srv_2: 'Max Cooling Package — Wash + Freon Top-Up (Rp225,000)',
      opt_srv_3: 'Freon Top-Up / Refill Only (R32 / R410A / R22)',
      opt_srv_4: 'AC Uninstall & Installation (Rp350,000 / unit)',
      opt_srv_5: 'AC Repair & Home Maintenance',
      err_service: 'Please select a service first.',
      label_address: 'Full Visit Address',
      ph_address:
        'Street name, house/unit number, neighborhood, district, and nearby landmark...',
      err_address:
        'Please enter a complete address (at least 10 characters) so our technician can locate your home.',
      form_submit_btn: 'Send Booking via WhatsApp',
      form_privacy_note:
        'Your details are kept private and used solely to schedule your SejukPro technician visit.',

      // Footer Section
      footer_about:
        'Your trusted partner for residential and commercial AC care and home maintenance. Prioritizing honest diagnostics, neat workmanship, and an official 30-day service warranty.',
      footer_nav_title: 'Navigation',
      footer_nav_home: 'Home',
      footer_hours_title: 'Operating Hours',
      footer_days_1: 'Monday – Friday',
      footer_time_1: '08:00 AM – 08:00 PM (WIB)',
      footer_days_2: 'Saturday – Sunday & Holidays',
      footer_time_2: '08:00 AM – 06:00 PM (WIB)',
      footer_open_badge: 'Open Every Day',
      footer_contact_title: 'Office & Contact',
      footer_address:
        'Jl. Melati Raya No. 48, Kebayoran Baru, South Jakarta 12160',
      footer_copyright:
        '© 2026 SejukPro Indonesia. All rights reserved.',
      footer_tagline: 'Guaranteed AC Service & Home Maintenance Specialists',

      // Floating WhatsApp
      floating_wa_tooltip: 'Need Help? Chat on WA',
    },
  };

  // Service value mapping for localized WhatsApp booking text
  const serviceNameByLang = {
    id: {
      'Cuci AC': 'Cuci AC Rutin (Rp75.000 / unit)',
      'Paket Dingin Maksimal':
        'Paket Dingin Maksimal — Cuci + Tambah Freon (Rp225.000)',
      'Tambah / Isi Freon': 'Tambah / Isi Freon (R32 / R410A / R22)',
      'Bongkar Pasang AC': 'Bongkar Pasang AC (Rp350.000 / unit)',
      'Perbaikan & Maintenance': 'Perbaikan Kerusakan & Maintenance Rumah',
    },
    en: {
      'Cuci AC': 'Routine AC Cleaning (Rp75,000 / unit)',
      'Paket Dingin Maksimal':
        'Max Cooling Package — Wash + Freon Top-Up (Rp225,000)',
      'Tambah / Isi Freon': 'Freon Top-Up / Refill (R32 / R410A / R22)',
      'Bongkar Pasang AC': 'AC Uninstall & Installation (Rp350,000 / unit)',
      'Perbaikan & Maintenance': 'AC Repair & Home Maintenance',
    },
  };

  /* ==========================================================================
     2. LANGUAGE SWITCHER CONTROLLER (DEFAULT: BAHASA INDONESIA)
     ========================================================================== */
  let currentLang = 'id';

  const langToggleButtons = document.querySelectorAll('[data-lang-toggle]');

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.id;
    currentLang = lang;

    // Update <html lang="...">, document title, and meta description
    document.documentElement.lang = lang;
    document.title = dict.page_title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', dict.page_desc);
    }

    // Update all text elements with [data-i18n]
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    // Update form input placeholders with [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Update accessible aria-label & title attributes with [data-i18n-aria]
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
        if (el.hasAttribute('title')) {
          el.setAttribute('title', dict[key]);
        }
      }
    });

    // Update direct WhatsApp CTA links pre-filled greeting
    const encodedGreeting = encodeURIComponent(dict.direct_wa_text);
    document.querySelectorAll('[data-wa-direct]').forEach((link) => {
      link.setAttribute(
        'href',
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedGreeting}`
      );
    });

    // Update language toggle button indicators (Desktop & Mobile)
    langToggleButtons.forEach((btn) => {
      const mobileLabel = btn.querySelector('.lang-label');
      const currentSpan = btn.querySelector('.lang-current');
      const inactiveSpan = btn.querySelector('.lang-inactive');

      if (mobileLabel) {
        mobileLabel.textContent = lang === 'id' ? 'ID | EN' : 'EN | ID';
      }

      if (currentSpan && inactiveSpan) {
        if (lang === 'id') {
          currentSpan.textContent = 'ID';
          currentSpan.classList.add('fw-bold', 'text-primary-custom');
          currentSpan.classList.remove('text-muted');

          inactiveSpan.textContent = 'EN';
          inactiveSpan.classList.add('text-muted');
          inactiveSpan.classList.remove('fw-bold', 'text-primary-custom');
        } else {
          currentSpan.textContent = 'ID';
          currentSpan.classList.add('text-muted');
          currentSpan.classList.remove('fw-bold', 'text-primary-custom');

          inactiveSpan.textContent = 'EN';
          inactiveSpan.classList.add('fw-bold', 'text-primary-custom');
          inactiveSpan.classList.remove('text-muted');
        }
      }

      btn.setAttribute(
        'aria-label',
        lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'
      );
    });
  }

  langToggleButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = currentLang === 'id' ? 'en' : 'id';
      applyLanguage(nextLang);
    });
  });

  // Initialize default language (Bahasa Indonesia)
  applyLanguage('id');

  /* ==========================================================================
     3. STICKY NAVBAR SCROLL STATE & MOBILE MENU COLLAPSE
     ========================================================================== */
  const mainNavbar = document.getElementById('mainNavbar');
  const navbarCollapseEl = document.getElementById('navbarContent');

  function handleNavbarScroll() {
    if (!mainNavbar) return;
    if (window.scrollY > 16) {
      mainNavbar.classList.add('navbar-scrolled');
    } else {
      mainNavbar.classList.remove('navbar-scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // Auto-close mobile navbar menu when any nav link / CTA is clicked
  if (navbarCollapseEl && typeof bootstrap !== 'undefined') {
    const navInteractiveLinks = navbarCollapseEl.querySelectorAll(
      'a.nav-link, a.btn'
    );
    navInteractiveLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (navbarCollapseEl.classList.contains('show')) {
          const bsCollapse =
            bootstrap.Collapse.getInstance(navbarCollapseEl) ||
            new bootstrap.Collapse(navbarCollapseEl, { toggle: false });
          bsCollapse.hide();
        }
      });
    });
  }

  /* ==========================================================================
     4. PRE-SELECT SERVICE FROM SERVICE & PRICING CARDS
     ========================================================================== */
  const serviceSelect = document.getElementById('serviceType');
  const customerNameInput = document.getElementById('customerName');

  document.querySelectorAll('[data-select-service]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const selectedValue = trigger.getAttribute('data-select-service');
      if (serviceSelect && selectedValue) {
        serviceSelect.value = selectedValue;
        serviceSelect.classList.remove('is-invalid');
      }
      // Smoothly focus the Name input once scrolling reaches the booking section
      setTimeout(() => {
        if (customerNameInput) {
          customerNameInput.focus({ preventScroll: true });
        }
      }, 550);
    });
  });

  /* ==========================================================================
     5. QUICK BOOKING FORM VALIDATION & WHATSAPP LINK GENERATOR
     ========================================================================== */
  const bookingForm = document.getElementById('bookingForm');
  const customerPhoneInput = document.getElementById('customerPhone');
  const customerAddressInput = document.getElementById('customerAddress');

  function normalizePhone(rawPhone) {
    return rawPhone.replace(/[\s\-().]/g, '');
  }

  function validateField(field) {
    if (!field) return true;
    let isValid = true;
    const val = field.value.trim();

    if (field === customerNameInput) {
      isValid = val.length >= 3;
    } else if (field === customerPhoneInput) {
      const cleaned = normalizePhone(val);
      isValid = /^\+?[0-9]{9,15}$/.test(cleaned);
    } else if (field === serviceSelect) {
      isValid = val !== '';
    } else if (field === customerAddressInput) {
      isValid = val.length >= 10;
    }

    if (!isValid) {
      field.classList.add('is-invalid');
      field.classList.remove('is-valid');
    } else {
      field.classList.remove('is-invalid');
      field.classList.add('is-valid');
    }

    return isValid;
  }

  if (bookingForm) {
    const formFields = [
      customerNameInput,
      customerPhoneInput,
      serviceSelect,
      customerAddressInput,
    ];

    // Live re-validation when user edits a field that was previously marked
    formFields.forEach((field) => {
      if (!field) return;
      const eventType = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventType, () => {
        if (
          field.classList.contains('is-invalid') ||
          field.classList.contains('is-valid')
        ) {
          validateField(field);
        }
      });
    });

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();

      // Validate all fields
      let firstInvalidField = null;
      let isFormValid = true;

      formFields.forEach((field) => {
        const valid = validateField(field);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidField) {
            firstInvalidField = field;
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      // Extract clean user inputs
      const name = customerNameInput.value.trim();
      const phone = customerPhoneInput.value.trim();
      const serviceKey = serviceSelect.value;
      const address = customerAddressInput.value.trim();

      const localizedService =
        (serviceNameByLang[currentLang] &&
          serviceNameByLang[currentLang][serviceKey]) ||
        serviceKey;

      // Build formatted WhatsApp order message according to active language
      const messageLines =
        currentLang === 'en'
          ? [
              'Hello Admin *SejukPro*, I would like to book a service visit:',
              '',
              `*Name:* ${name}`,
              `*WhatsApp:* ${phone}`,
              `*Service:* ${localizedService}`,
              `*Address:* ${address}`,
              '',
              'Please confirm the available technician schedule. Thank you!',
            ]
          : [
              'Halo Admin *SejukPro*, saya ingin memesan layanan kunjungan teknisi:',
              '',
              `*Nama:* ${name}`,
              `*No. WhatsApp:* ${phone}`,
              `*Layanan:* ${localizedService}`,
              `*Alamat:* ${address}`,
              '',
              'Mohon konfirmasi jadwal teknisi yang tersedia. Terima kasih!',
            ];

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        messageLines.join('\n')
      )}`;

      // Open WhatsApp chat in a new browser tab
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }
});
