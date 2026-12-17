/* ==========================================================================
   PT. Tomberto Prima Sentosa (PT. TPS) — Main Interactive Script
   - Applies SITE_CONFIG across main page & all 5 property detail pages
   - Bilingual EN / ID toggle (default EN)
   - WhatsApp, Email, Phone & Copy-to-Clipboard interactions
   - Smooth animations & visual effects (no scroll progress bar, zero forced reflow)
   ========================================================================== */

(function () {
  const cfg = window.SITE_CONFIG || {
    brandShort: "PT. TPS",
    brandName: "PT. Tomberto Prima Sentosa",
    agentName: "Thomas Rudy (Director)",
    whatsappNumber: "628127000868",
    phoneDisplay: "+62 812 7000 868",
    email: "rudy25des@gmail.com",
    address:
      "Jl. Orchard Boulevard, Ruko Tunas 2, Blk C No. 2, Batam Centre, Batam, Indonesia",
    defaultLang: "en"
  };

  let currentLang = cfg.defaultLang || "en";
  let toastTimer = null;

  const translations = {
    en: {
      brandTagline: "PT. TPS • Real Estate Agency Batam",
      navOfferings: "Properties We Market",
      navContact: "Contact",
      navCta: "Contact Us",
      crumbHome: "Home",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Your Trusted Property Partner in Batam, Indonesia',
      heroTitle:
        'Industrial &amp; Factory Property Agency <span class="highlight">in Batam, Indonesia</span>',
      heroLead:
        "<strong>PT. Tomberto Prima Sentosa (PT. TPS)</strong> connects manufacturers, logistics operators, and corporate investors with <strong>Factory Land, Factories, Warehouses, Shophouses, and Corporate Housing</strong> across Batam's strategic industrial zones.",
      btnWa: "WhatsApp Director",
      btnEmail: "Send Email",
      offerKicker: "MOVE IN THE FIELD",
      offerTitle: "Properties We Market in Batam",
      offerSub:
        "Dedicated B2B & industrial real estate brokerage. Select any property category below to view full details and specifications.",
      badgeIndustrial: "Industrial",
      badgeBoth: "Rent & Sale",
      badgeCommercial: "Commercial",
      badgeCorporate: "Corporate",
      cat1Title: "Factory Land",
      cat1Desc:
        "Zoned industrial land parcels ready for factory construction and custom manufacturing developments in Batam FTZ.",
      cat2Title: "Factory",
      cat2Desc:
        "Ready-to-operate manufacturing plants with high-voltage power, heavy floor load, and container-grade access.",
      cat3Title: "Warehouse",
      cat3Desc:
        "Logistics, bonded, and distribution warehouses near Batam's seaports and industrial hubs with 40ft container access.",
      cat4Title: "Shophouse",
      cat4Desc:
        "Multi-story commercial shophouses (ruko) for corporate branch offices, trading showrooms, and operational HQs.",
      cat5Title: "Corporate Housing",
      cat5Desc:
        "Executive residences, expatriate accommodations, and company staff housing near Batam's industrial estates.",
      viewDetails: "View details →",
      offerNote:
        "* PT. Tomberto Prima Sentosa (PT. TPS) operates as an independent real estate agency. Visuals are original representative illustrations.",
      contactKicker: "GET IN TOUCH",
      contactTitle: "Contact PT. Tomberto Prima Sentosa",
      contactSub:
        "Speak directly with our Director for industrial property listings, site visits, and corporate relocation support in Batam.",
      actionChat: "Chat",
      actionCopy: "Copy",
      actionEmail: "Email",
      actionCall: "Call",
      phoneLabel: "Direct Phone",
      officeLabel: "Batam Office",
      formTitle: "Send a Corporate Inquiry",
      formDesc:
        "Share your company's property requirements in Batam, then send directly via WhatsApp or Email.",
      labelName: "Name / Company",
      phName: "e.g., PT Manufacturing Indonesia",
      labelNeed: "Property Category",
      labelMessage: "Required Area, Size & Notes",
      phMessage:
        "e.g., Need 3,000 sqm factory in Batam Centre / Batu Ampar, container access...",
      submitWa: "Send via WhatsApp",
      submitEmail: "Send via Email",
      footerLegal:
        "Real Estate Agency • Batam, Indonesia. All visuals are original non-exclusive illustrations.",

      // Shared Detail Page Labels
      detailOverviewTitle: "Overview",
      detailSpecsTitle: "Key Specifications",
      detailWhyTitle: "How PT. TPS Supports Your Company",
      stickySub:
        "Speak directly with our Director for current available listings, specifications, and pricing in Batam.",
      otherKicker: "OTHER CATEGORIES",
      otherTitle: "Explore Other Properties in Batam",

      // Factory Land Detail
      flBadge: "Industrial Land • Batam FTZ",
      flTitle: "Factory Land in Batam for Industrial Development",
      flLead:
        "Strategic, ready-to-build industrial land parcels across Batam's designated industrial zones—ideal for manufacturing plants, custom built-to-suit factories, and long-term industrial investment.",
      flOverview1:
        "Batam is one of Indonesia's premier manufacturing and export hubs, positioned minutes away from Singapore with Free Trade Zone (FTZ) advantages. Through PT. Tomberto Prima Sentosa (PT. TPS), corporate investors and factory operators gain direct access to prepared industrial land parcels with clear zoning and infrastructure.",
      flOverview2:
        "Whether your company requires a compact plot for light manufacturing or multi-hectare industrial land for heavy production and export logistics, we shortlist verified land options aligned with your engineering and budget criteria.",
      flSpec1T: "Flexible Plot Sizes",
      flSpec1D:
        "From 2,000 sqm up to multi-hectare industrial parcels inside or near major Batam industrial estates.",
      flSpec2T: "Industrial Zoning",
      flSpec2D:
        "Official industrial allocation supporting manufacturing, assembly, marine/offshore, and logistics builds.",
      flSpec3T: "Ready Infrastructure",
      flSpec3D:
        "Wide concrete container roads, drainage, industrial power grid access, water supply, and fiber connectivity.",
      flSpec4T: "Clear Land Title",
      flSpec4D:
        "Verified UWTO / HGB documentation coordination with land owners and relevant Batam authorities.",
      flPoint1:
        "Curated industrial land options across Batam Centre, Batu Ampar, Kabil, Mukakuning, and Tanjung Uncang corridors.",
      flPoint2:
        "Direct site inspection coordination and transparent comparison of land contour, road access, and utility readiness.",
      flPoint3:
        "Direct negotiation assistance with landowners and industrial estate developers.",
      flPoint4:
        "Bilingual & cross-border communication support for local and international corporate buyers.",
      stickyTitle: "Inquire About Factory Land",

      // Factory Detail
      facBadge: "Manufacturing Facility • Rent & Sale",
      facTitle: "Ready-to-Use Factory Buildings in Batam",
      facLead:
        "Move-in ready industrial factories for lease or acquisition in Batam—designed for electronics, precision engineering, assembly, and export-oriented manufacturing operations.",
      facOverview1:
        "Setting up production quickly in Batam requires a factory building that already meets industrial safety, power capacity, and heavy-logistics standards. PT. Tomberto Prima Sentosa (PT. TPS) sources standalone factories and terraced industrial park units for immediate operation.",
      facOverview2:
        "We match your production footprint—including office wing ratio, ceiling clearance, crane capability, and container yard space—with available units across Batam's leading industrial estates.",
      facSpec1T: "Production Floor Load",
      facSpec1D:
        "Reinforced industrial concrete slabs engineered for heavy machinery, racking, and forklift traffic.",
      facSpec2T: "High-Capacity Power",
      facSpec2D:
        "Industrial electrical supply with transformer upgrade readiness to support continuous manufacturing lines.",
      facSpec3T: "Integrated Office Wing",
      facSpec3D:
        "Dedicated administration & management office floors connected directly to the production hall.",
      facSpec4T: "40ft Container Access",
      facSpec4D:
        "Wide industrial gates, loading bays, and direct arterial access toward Batam's international seaports.",
      facPoint1:
        "Access to both lease and purchase factory listings across Batam's established industrial parks.",
      facPoint2:
        "Fast shortlisting based on required built-up area (sqm), power (kVA), and ceiling height.",
      facPoint3:
        "Arranged on-site technical walkthroughs for your plant engineers and management team.",
      facPoint4:
        "Transparent lease term and sale negotiation support directly with property owners.",
      facStickyTitle: "Inquire About Factory Units",

      // Warehouse Detail
      whBadge: "Logistics & Storage • Rent & Sale",
      whTitle: "Logistics & Industrial Warehouses in Batam",
      whLead:
        "High-clearance warehouses for rent and sale near Batam's major cargo ports and industrial parks—built for supply chain, import/export distribution, and factory inventory storage.",
      whOverview1:
        "Efficient warehousing is critical for manufacturers, freight forwarders, and regional distributors operating in Batam. PT. Tomberto Prima Sentosa (PT. TPS) offers curated warehouse options ranging from compact distribution units to large high-bay logistics complexes.",
      whOverview2:
        "We prioritize units with smooth container maneuvering, strong floor bearing capacity, elevated loading docks, and 24/7 industrial estate security.",
      whSpec1T: "High Clear Ceiling",
      whSpec1D:
        "High roof clearance supporting multi-tier pallet racking and efficient vertical storage volume.",
      whSpec2T: "Loading Docks & Apron",
      whSpec2D:
        "Wide concrete truck apron for 20ft & 40ft containers with sheltered loading bays and dock options.",
      whSpec3T: "Port Proximity",
      whSpec3D:
        "Strategic locations near Batu Ampar Port, Kabil Port, Batam Centre, and Hang Nadim Airport corridors.",
      whSpec4T: "Flexible Terms",
      whSpec4D:
        "Options for annual lease, multi-year corporate tenancy, or outright warehouse acquisition.",
      whPoint1:
        "Wide portfolio of warehouse units across Batam's primary logistics and industrial zones.",
      whPoint2:
        "Fast matching by floor area, container access, security, and target lease/purchase budget.",
      whPoint3:
        "Free site inspection scheduling and side-by-side property comparisons.",
      whPoint4:
        "Direct coordination with owners through handover and lease or purchase completion.",
      whStickyTitle: "Inquire About Warehouse Units",

      // Shophouse Detail
      shBadge: "Commercial Business Space • Rent & Sale",
      shTitle: "Commercial Shophouses (Ruko) in Batam",
      shLead:
        "Prime multi-story shophouses in Batam's commercial and business districts—ideal for corporate representative offices, industrial supplier showrooms, logistics branches, and B2B operations.",
      shOverview1:
        "Many industrial companies and regional suppliers establish a dedicated commercial shophouse in Batam Centre, Nagoya, or near industrial gateways to handle administration, client meetings, and product display while keeping production at the plant.",
      shOverview2:
        "PT. Tomberto Prima Sentosa (PT. TPS) sources single and adjoining shophouse units with strong main-road visibility, ample parking, and modern commercial infrastructure.",
      shSpec1T: "Prime Business Corridors",
      shSpec1D:
        "Located in Batam Centre, Nagoya, Sukajadi, and commercial blocks adjacent to major industrial zones.",
      shSpec2T: "2 to 4 Story Layouts",
      shSpec2D:
        "Flexible multi-floor space separating reception/showroom on ground level and offices on upper levels.",
      shSpec3T: "Ample Parking & Access",
      shSpec3D:
        "Wide paved parking aprons and direct road frontage for corporate visitors and light delivery vans.",
      shSpec4T: "Rent or Purchase",
      shSpec4D:
        "Available for corporate lease or commercial asset ownership with transparent documentation.",
      shPoint1:
        "Curated commercial shophouse units matched to your business visibility and office space needs.",
      shPoint2:
        "Options for adjoining double or triple units for larger corporate branch operations.",
      shPoint3:
        "Coordinated site visits and direct owner price negotiation.",
      shStickyTitle: "Inquire About Shophouses",

      // Housing Detail
      hsBadge: "Corporate & Executive Residences",
      hsTitle: "Corporate & Executive Housing in Batam",
      hsLead:
        "Dedicated housing solutions for factory directors, expatriate engineers, and company personnel relocating to Batam—located in secure residential clusters near industrial parks and Batam Centre.",
      hsOverview1:
        "When manufacturing and industrial companies expand into Batam, securing reliable housing for plant managers, visiting engineers, and corporate teams is essential. PT. Tomberto Prima Sentosa (PT. TPS) provides streamlined B2B housing sourcing aligned with company lease policies.",
      hsOverview2:
        "We coordinate single executive residences as well as multiple units within gated clusters close to Batam Centre Ferry Terminal, Sukajadi, and key industrial commuting routes.",
      hsSpec1T: "Executive & Expat Homes",
      hsSpec1D:
        "Move-in ready modern residences in secure gated communities with 24/7 security for management & expatriates.",
      hsSpec2T: "Multi-Unit Staff Leases",
      hsSpec2D:
        "Coordinated sourcing of multiple residential units for technical teams and company staff accommodation.",
      hsSpec3T: "Commute-Friendly Areas",
      hsSpec3D:
        "Close proximity to Batam Centre, ferry terminals to Singapore, and main roads to Batam's industrial parks.",
      hsSpec4T: "Corporate Lease & Buy",
      hsSpec4D:
        "Annual corporate tenancy agreements or company residential asset purchases handled professionally.",
      hsPoint1:
        "One-stop partner alongside your factory, warehouse, or industrial land acquisition in Batam.",
      hsPoint2:
        "Pre-screened properties in safe, well-maintained residential estates.",
      hsPoint3:
        "Fast viewing coordination and corporate contract assistance directly with property owners.",
      hsStickyTitle: "Inquire About Corporate Housing"
    },
    id: {
      brandTagline: "PT. TPS • Agen Properti Batam",
      navOfferings: "Properti yang Dipasarkan",
      navContact: "Kontak",
      navCta: "Hubungi Kami",
      crumbHome: "Beranda",
      heroEyebrow:
        '<span class="dot" aria-hidden="true"></span> Mitra Properti Terpercaya Anda di Batam, Indonesia',
      heroTitle:
        'Agen Properti Pabrik &amp; Industri <span class="highlight">di Batam, Indonesia</span>',
      heroLead:
        "<strong>PT. Tomberto Prima Sentosa (PT. TPS)</strong> menghubungkan perusahaan manufaktur, operator logistik, dan investor korporat dengan <strong>Lahan Pabrik, Pabrik Siap Pakai, Warehouse, Ruko Komersial, dan Hunian Korporat</strong> di kawasan strategis Batam.",
      btnWa: "WhatsApp Direktur",
      btnEmail: "Kirim Email",
      offerKicker: "BIDANG LAYANAN KAMI",
      offerTitle: "Properti yang Kami Pasarkan di Batam",
      offerSub:
        "Layanan agensi properti khusus B2B & industri. Pilih kategori properti di bawah untuk melihat penjelasan dan spesifikasi lengkapnya.",
      badgeIndustrial: "Industri",
      badgeBoth: "Sewa & Jual",
      badgeCommercial: "Komersial",
      badgeCorporate: "Korporat",
      cat1Title: "Lahan Pabrik (Factory Land)",
      cat1Desc:
        "Kavling lahan zona industri siap bangun untuk pabrik manufaktur dan pengembangan industri di kawasan FTZ Batam.",
      cat2Title: "Pabrik (Factory)",
      cat2Desc:
        "Bangunan pabrik siap operasional dengan daya listrik industri, struktur lantai heavy-duty, dan akses kontainer.",
      cat3Title: "Gudang (Warehouse)",
      cat3Desc:
        "Gudang logistik, berikat, dan distribusi dekat pelabuhan & kawasan industri Batam dengan akses kontainer 40ft.",
      cat4Title: "Ruko Komersial (Shophouse)",
      cat4Desc:
        "Ruko bertingkat untuk kantor cabang perusahaan, showroom supplier industri, dan pusat operasional B2B.",
      cat5Title: "Hunian Korporat (Housing)",
      cat5Desc:
        "Hunian eksekutif, tempat tinggal ekspatriat, dan perumahan staf perusahaan dekat kawasan industri Batam.",
      viewDetails: "Lihat detail →",
      offerNote:
        "* PT. Tomberto Prima Sentosa (PT. TPS) beroperasi sebagai agen properti independen. Seluruh visual adalah ilustrasi orisinal.",
      contactKicker: "HUBUNGI KAMI",
      contactTitle: "Kontak PT. Tomberto Prima Sentosa",
      contactSub:
        "Hubungi langsung Direktur kami untuk daftar properti industri terbaru, jadwal survei lokasi, dan dukungan relokasi perusahaan di Batam.",
      actionChat: "Chat",
      actionCopy: "Salin",
      actionEmail: "Email",
      actionCall: "Telepon",
      phoneLabel: "Telepon Langsung",
      officeLabel: "Kantor Batam",
      formTitle: "Kirim Pertanyaan Perusahaan",
      formDesc:
        "Sampaikan kebutuhan properti perusahaan Anda di Batam, lalu kirim langsung lewat WhatsApp atau Email.",
      labelName: "Nama / Perusahaan",
      phName: "Contoh: PT Manufaktur Indonesia",
      labelNeed: "Kategori Properti",
      labelMessage: "Area Target, Estimasi Luas & Catatan",
      phMessage:
        "Contoh: Butuh pabrik 3.000 m² di Batam Centre / Batu Ampar, akses kontainer...",
      submitWa: "Kirim via WhatsApp",
      submitEmail: "Kirim via Email",
      footerLegal:
        "Agen Properti • Batam, Indonesia. Seluruh visual adalah ilustrasi orisinal non-eksklusif.",

      // Shared Detail Page Labels
      detailOverviewTitle: "Gambaran Umum",
      detailSpecsTitle: "Spesifikasi Utama",
      detailWhyTitle: "Dukungan PT. TPS untuk Perusahaan Anda",
      stickySub:
        "Hubungi langsung Direktur kami untuk daftar unit tersedia, spesifikasi, dan harga terbaru di Batam.",
      otherKicker: "KATEGORI LAINNYA",
      otherTitle: "Lihat Properti Lainnya di Batam",

      // Factory Land Detail
      flBadge: "Lahan Industri • Kawasan FTZ Batam",
      flTitle: "Lahan Pabrik di Batam untuk Pengembangan Industri",
      flLead:
        "Kavling lahan industri siap bangun di zona industri resmi Batam—ideal untuk pembangunan pabrik manufaktur, fasilitas built-to-suit, dan investasi industri jangka panjang.",
      flOverview1:
        "Batam merupakan salah satu pusat manufaktur dan ekspor utama di Indonesia yang sangat dekat dengan Singapura dengan keunggulan Free Trade Zone (FTZ). Melalui PT. Tomberto Prima Sentosa (PT. TPS), investor dan pelaku industri mendapatkan akses langsung ke kavling lahan siap bangun dengan zonasi dan infrastruktur jelas.",
      flOverview2:
        "Baik untuk kebutuhan lahan pabrik skala menengah maupun lahan multi-hektar untuk manufaktur berat dan logistik ekspor, kami menyaring pilihan lahan terverifikasi sesuai kebutuhan teknis dan anggaran perusahaan Anda.",
      flSpec1T: "Luas Kavling Fleksibel",
      flSpec1D:
        "Tersedia mulai 2.000 m² hingga beberapa hektar di dalam maupun sekitar kawasan industri utama Batam.",
      flSpec2T: "Zonasi Industri Resmi",
      flSpec2D:
        "Peruntukan industri resmi untuk manufaktur, perakitan, maritim/offshore, dan fasilitas logistik.",
      flSpec3T: "Infrastruktur Siap",
      flSpec3D:
        "Akses jalan beton lebar untuk kontainer, drainase, jaringan listrik industri, air bersih, dan fiber optik.",
      flSpec4T: "Legalitas Lahan Jelas",
      flSpec4D:
        "Koordinasi verifikasi dokumen UWTO / HGB bersama pemilik lahan dan instansi terkait di Batam.",
      flPoint1:
        "Pilihan lahan industri terkurasi di koridor Batam Centre, Batu Ampar, Kabil, Mukakuning, dan Tanjung Uncang.",
      flPoint2:
        "Penjadwalan survei lokasi langsung beserta perbandingan transparan kontur tanah, akses jalan, dan utilitas.",
      flPoint3:
        "Pendampingan negosiasi langsung dengan pemilik lahan dan pengembang kawasan industri.",
      flPoint4:
        "Dukungan komunikasi lintas bahasa untuk investor perusahaan lokal maupun internasional.",
      stickyTitle: "Tanya Ketersediaan Lahan Pabrik",

      // Factory Detail
      facBadge: "Fasilitas Manufaktur • Sewa & Jual",
      facTitle: "Bangunan Pabrik Siap Pakai di Batam",
      facLead:
        "Pabrik industri siap operasional untuk disewa maupun dibeli di Batam—dirancang untuk manufaktur elektronik, teknik presisi, perakitan, dan industri berorientasi ekspor.",
      facOverview1:
        "Memulai produksi dengan cepat di Batam membutuhkan gedung pabrik yang sudah memenuhi standar keselamatan industri, kapasitas listrik besar, dan akses logistik berat. PT. Tomberto Prima Sentosa (PT. TPS) menyediakan pilihan pabrik mandiri maupun unit kawasan industri siap pakai.",
      facOverview2:
        "Kami mencocokkan kebutuhan produksi Anda—termasuk area kantor, tinggi plafon, kesiapan crane, dan halaman kontainer—dengan unit tersedia di kawasan industri unggulan Batam.",
      facSpec1T: "Kekuatan Lantai Industri",
      facSpec1D:
        "Pelat beton bertulang industri yang dirancang untuk mesin berat, racking, dan lalu lintas forklift.",
      facSpec2T: "Daya Listrik Besar",
      facSpec2D:
        "Pasokan listrik industri dengan kesiapan upgrade trafo untuk mendukung lini produksi berkelanjutan.",
      facSpec3T: "Area Kantor Terintegrasi",
      facSpec3D:
        "Ruang kantor administrasi & manajemen yang terhubung langsung ke area produksi.",
      facSpec4T: "Akses Kontainer 40ft",
      facSpec4D:
        "Gerbang industri lebar, loading bay, dan akses utama menuju pelabuhan internasional Batam.",
      facPoint1:
        "Akses ke listing pabrik sewa maupun jual di kawasan industri mapan Batam.",
      facPoint2:
        "Kurasi cepat berdasarkan luas bangunan (m²), kapasitas daya (kVA), dan tinggi bangunan.",
      facPoint3:
        "Penjadwalan survei teknis di lokasi untuk tim engineering dan manajemen pabrik Anda.",
      facPoint4:
        "Pendampingan negosiasi syarat sewa maupun harga beli secara transparan langsung ke pemilik.",
      facStickyTitle: "Tanya Unit Pabrik Tersedia",

      // Warehouse Detail
      whBadge: "Logistik & Penyimpanan • Sewa & Jual",
      whTitle: "Gudang Logistik & Industri di Batam",
      whLead:
        "Gudang berplafon tinggi untuk sewa dan beli dekat pelabuhan kargo dan kawasan industri Batam—ideal untuk rantai pasok, distribusi ekspor-impor, dan penyimpanan stok pabrik.",
      whOverview1:
        "Pergudangan yang efisien sangat penting bagi perusahaan manufaktur, ekspedisi, dan distributor regional di Batam. PT. Tomberto Prima Sentosa (PT. TPS) menawarkan pilihan gudang mulai dari unit distribusi hingga kompleks logistik skala besar.",
      whOverview2:
        "Kami memprioritaskan unit dengan manuver kontainer yang mudah, daya dukung lantai kuat, loading dock, dan keamanan kawasan industri 24 jam.",
      whSpec1T: "Plafon Tinggi",
      whSpec1D:
        "Tinggi bangunan optimal untuk sistem racking bertingkat dan kapasitas penyimpanan maksimal.",
      whSpec2T: "Loading Dock & Halaman Luas",
      whSpec2D:
        "Halaman beton luas untuk kontainer 20ft & 40ft lengkap dengan area bongkar muat.",
      whSpec3T: "Dekat Pelabuhan",
      whSpec3D:
        "Lokasi strategis dekat Pelabuhan Batu Ampar, Pelabuhan Kabil, Batam Centre, dan koridor Bandara Hang Nadim.",
      whSpec4T: "Skema Fleksibel",
      whSpec4D:
        "Tersedia opsi sewa tahunan, kontrak korporat multi-tahun, atau pembelian aset gudang.",
      whPoint1:
        "Portofolio luas unit gudang di zona logistik dan industri utama Batam.",
      whPoint2:
        "Pencocokan cepat sesuai luas lantai, akses kontainer, keamanan, dan anggaran perusahaan.",
      whPoint3:
        "Gratis penjadwalan survei lokasi dan perbandingan beberapa kandidat unit.",
      whPoint4:
        "Koordinasi langsung dengan pemilik hingga proses serah terima selesai.",
      whStickyTitle: "Tanya Unit Gudang Tersedia",

      // Shophouse Detail
      shBadge: "Ruang Bisnis Komersial • Sewa & Jual",
      shTitle: "Ruko Komersial (Shophouse) di Batam",
      shLead:
        "Ruko bertingkat strategis di pusat bisnis Batam—ideal untuk kantor perwakilan perusahaan, showroom supplier industri, kantor cabang logistik, dan operasional B2B.",
      shOverview1:
        "Banyak perusahaan industri dan supplier regional menggunakan ruko komersial di Batam Centre, Nagoya, atau dekat gerbang kawasan industri sebagai kantor administrasi, ruang pertemuan klien, dan showroom produk.",
      shOverview2:
        "PT. Tomberto Prima Sentosa (PT. TPS) mencarikan unit ruko tunggal maupun gandeng dengan visibilitas jalan utama yang baik, parkir luas, dan infrastruktur bisnis modern.",
      shSpec1T: "Koridor Bisnis Utama",
      shSpec1D:
        "Berlokasi di Batam Centre, Nagoya, Sukajadi, dan blok komersial dekat kawasan industri.",
      shSpec2T: "Bangunan 2–4 Lantai",
      shSpec2D:
        "Tata ruang fleksibel memisahkan area resepsionis/showroom di lantai dasar dan kantor di lantai atas.",
      shSpec3T: "Parkir & Akses Luas",
      shSpec3D:
        "Area parkir luas dan akses jalan utama yang nyaman untuk tamu korporat dan kendaraan operasional.",
      shSpec4T: "Sewa atau Beli",
      shSpec4D:
        "Tersedia untuk sewa korporat maupun kepemilikan aset komersial dengan dokumen jelas.",
      shPoint1:
        "Kurasi unit ruko sesuai kebutuhan visibilitas bisnis dan kapasitas ruang kantor Anda.",
      shPoint2:
        "Tersedia opsi unit gandeng (2–3 ruko) untuk kebutuhan operasional cabang yang lebih besar.",
      shPoint3:
        "Penjadwalan survei lokasi dan negosiasi harga langsung dengan pemilik.",
      shStickyTitle: "Tanya Unit Ruko Tersedia",

      // Housing Detail
      hsBadge: "Hunian Korporat & Eksekutif",
      hsTitle: "Hunian Korporat & Eksekutif di Batam",
      hsLead:
        "Solusi tempat tinggal bagi direktur pabrik, engineer ekspatriat, dan staf perusahaan yang bertugas di Batam—berada di cluster aman dekat kawasan industri dan Batam Centre.",
      hsOverview1:
        "Saat perusahaan manufaktur dan industri berekspansi ke Batam, penyediaan hunian yang nyaman dan aman bagi manajer pabrik, tenaga ahli asing, dan tim perusahaan sangatlah penting. PT. Tomberto Prima Sentosa (PT. TPS) melayani pencarian hunian B2B sesuai kebijakan sewa perusahaan.",
      hsOverview2:
        "Kami membantu mencarikan hunian eksekutif tunggal maupun beberapa unit sekaligus di perumahan berkeamanan 24 jam dekat Pelabuhan Feri Batam Centre, Sukajadi, dan jalur utama kawasan industri.",
      hsSpec1T: "Rumah Eksekutif & Ekspatriat",
      hsSpec1D:
        "Hunian modern siap huni di cluster tertutup dengan keamanan 24 jam untuk manajemen & ekspatriat.",
      hsSpec2T: "Sewa Multi-Unit Staf",
      hsSpec2D:
        "Pencarian terkoordinasi untuk beberapa unit rumah sekaligus bagi tim teknis dan staf perusahaan.",
      hsSpec3T: "Akses Mudah ke Pabrik",
      hsSpec3D:
        "Dekat Batam Centre, terminal feri ke Singapura, dan akses cepat ke kawasan industri Batam.",
      hsSpec4T: "Sewa Korporat & Beli",
      hsSpec4D:
        "Mendukung perjanjian sewa atas nama perusahaan maupun pembelian aset hunian korporat.",
      hsPoint1:
        "Layanan satu pintu bersama kebutuhan pabrik, gudang, atau lahan industri perusahaan Anda di Batam.",
      hsPoint2:
        "Properti terpilih di lingkungan perumahan yang aman dan terawat.",
      hsPoint3:
        "Koordinasi survei cepat dan pendampingan kontrak korporat langsung dengan pemilik.",
      hsStickyTitle: "Tanya Hunian Korporat"
    },
    zh: {
      brandTagline: "PT. TPS • 巴淡島專業房地產代理服務",
      navOfferings: "代理業務項目",
      navContact: "聯絡我們",
      navCta: "立即洽詢",
      crumbHome: "首頁",
      btnWa: "WhatsApp 聯絡董事",
      btnEmail: "寄送電子郵件",
      actionCall: "撥打電話",
      badgeIndustrial: "工業用地",
      badgeBoth: "租售皆可",
      badgeCommercial: "商業空間",
      badgeCorporate: "企業配套",
      cat1Title: "工廠樂園（工業用地）",
      cat2Title: "工廠（標準廠房）",
      cat3Title: "倉庫（物流倉儲）",
      cat4Title: "店屋（商業辦公）",
      cat5Title: "住房（企業主管與外派宿舍）",
      footerLegal: "專業房地產代理服務 • 印尼巴淡島。本網站所有視覺圖片皆為原創示意圖。",
      detailOverviewTitle: "項目概覽",
      detailSpecsTitle: "主要規格與特色",
      detailWhyTitle: "PT. TPS 如何協助貴公司",
      stickySub: "歡迎直接聯繫本公司董事，獲取巴淡島最新可選物件、詳細規格與報價。",
      otherKicker: "其他類別",
      otherTitle: "瀏覽巴淡島其他代理物業",

      flBadge: "工業用地 • 巴淡島自由貿易區",
      flTitle: "巴淡島工業開發與建廠用地",
      flLead: "位於巴淡島正式工業區內之平整建廠用地，適合設立製造工廠、客製化廠房與長期工業投資。",
      flOverview1: "巴淡島鄰近新加坡並享有自由貿易區（FTZ）優勢，是印尼核心製造與出口重鎮。透過 PT. Tomberto Prima Sentosa (PT. TPS)，企業投資者可直接對接產權清晰、基礎設施完善的工業用地。",
      flOverview2: "無論貴公司需要中小型製造基地或多公頃重工業與出口物流用地，我們皆能依工程規格與預算精準篩選合適地塊。",
      flSpec1T: "彈性土地面積",
      flSpec1D: "提供 2,000 平方米起至數公頃之工業地塊，鄰近或位於巴淡島各大工業園區。",
      flSpec2T: "正式工業分區",
      flSpec2D: "符合製造、組裝、海事工程及大型物流建設之官方工業用地分區。",
      flSpec3T: "完善基礎設施",
      flSpec3D: "寬敞混凝土貨櫃道路、排水系統、工業電力網路、供水與光纖通訊。",
      flSpec4T: "清晰土地權屬",
      flSpec4D: "協助與地主及巴淡島相關單位核對 UWTO / HGB 產權文件。",
      flPoint1: "涵蓋 Batam Centre、Batu Ampar、Kabil、Mukakuning 與 Tanjung Uncang 等核心工業走廊。",
      flPoint2: "安排實地勘察，透明比較地勢、道路通行與水電條件。",
      flPoint3: "直接協助與地主及工業園區開發商進行價格與條件洽談。",
      flPoint4: "提供多語溝通支援，協助本地與跨國企業順利完成交易。",
      stickyTitle: "洽詢工廠用地",

      facBadge: "製造廠房 • 租售皆可",
      facTitle: "巴淡島現成標準工業廠房",
      facLead: "可立即進駐投產之工業廠房租售，適合電子製造、精密工程、組裝與出口導向型企業。",
      facOverview1: "在巴淡島快速啟動產線需要符合工業安全、高壓電力與重型物流標準的廠房。PT. Tomberto Prima Sentosa (PT. TPS) 提供獨棟廠房與工業園區標準廠房選擇。",
      facOverview2: "我們依據貴公司所需廠房面積、辦公室比例、樓高、天車條件與貨櫃停放空間，快速配對合適物件。",
      facSpec1T: "工業級地坪承載",
      facSpec1D: "高強度鋼筋混凝土地坪，支援重型機台、貨架與堆高機作業。",
      facSpec2T: "工業大電力供應",
      facSpec2D: "具備工業電力容量與變壓器擴容條件，滿足連續生產需求。",
      facSpec3T: "附設辦公區域",
      facSpec3D: "獨立行政與管理辦公空間，直通生產車間方便管理。",
      facSpec4T: "40 呎貨櫃動線",
      facSpec4D: "寬敞工業大門與裝卸區，快速連接巴淡島各大國際貨運港口。",
      facPoint1: "同時掌握巴淡島成熟工業區內之廠房出租與出售資源。",
      facPoint2: "依面積（平方米）、用電量（kVA）與淨高快速篩選清單。",
      facPoint3: "為貴公司工程師與管理團隊安排現場技術勘察。",
      facPoint4: "透明協助與業主洽談租期、租金或買賣條件。",
      facStickyTitle: "洽詢標準廠房",

      whBadge: "物流與倉儲 • 租售皆可",
      whTitle: "巴淡島物流與工業倉庫",
      whLead: "鄰近巴淡島貨運港口與工業園區的高挑倉庫租售，適合供應鏈配送、進出口貨運與工廠原料庫存。",
      whOverview1: "高效倉儲是巴淡島製造業、貨運代理與區域分銷商的關鍵。PT. Tomberto Prima Sentosa (PT. TPS) 提供從中小型配送倉到大型高架物流倉的多元選擇。",
      whOverview2: "嚴選具備順暢貨櫃迴轉空間、高承載地坪、裝卸碼頭與 24 小時園區安保的優質倉庫。",
      whSpec1T: "高挑淨高設計",
      whSpec1D: "寬敞建築淨高，支援多層棧板貨架與最大化垂直儲位。",
      whSpec2T: "裝卸碼頭與大場地",
      whSpec2D: "寬敞混凝土場地供 20 呎與 40 呎貨櫃進出，附設防雨裝卸區。",
      whSpec3T: "鄰近港口與機場",
      whSpec3D: "位處 Batu Ampar 港、Kabil 港、Batam Centre 及 Hang Nadim 機場物流軸線。",
      whSpec4T: "彈性租售方案",
      whSpec4D: "支援年度租約、多年期企業長約或倉庫產權購置。",
      whPoint1: "涵蓋巴淡島主要物流與工業區之豐富倉庫資源。",
      whPoint2: "依面積、貨櫃通行、安保與預算快速精準配對。",
      whPoint3: "免費安排多間倉庫現場勘察與客觀比較。",
      whPoint4: "全程協調業主直至簽約與順利點交。",
      whStickyTitle: "洽詢倉庫物件",

      shBadge: "商業辦公空間 • 租售皆可",
      shTitle: "巴淡島商業店屋（辦公與展廳）",
      shLead: "位於巴淡島核心商圈之多層店屋，適合設立企業代表處、工業設備展示間、物流分公司與 B2B 營運據點。",
      shOverview1: "許多工業製造商與區域供應商會在 Batam Centre、Nagoya 或工業區門戶設立店屋據點，專責行政辦公、客戶接待與產品展示。",
      shOverview2: "PT. Tomberto Prima Sentosa (PT. TPS) 協助篩選臨主幹道、能見度高、停車便利之單間或連棟店屋。",
      shSpec1T: "核心商業區位",
      shSpec1D: "分布於 Batam Centre、Nagoya、Sukajadi 及工業區周邊商圈。",
      shSpec2T: "2 至 4 層彈性格局",
      shSpec2D: "一樓適合接待與展廳，樓上規劃為獨立企業辦公樓層。",
      shSpec3T: "寬敞停車與動線",
      shSpec3D: "臨路寬闊停車區，方便企業訪客與商務車輛進出。",
      shSpec4T: "出租或購置皆可",
      shSpec4D: "提供企業長租或商業產權購買，流程透明。",
      shPoint1: "依品牌曝光與辦公坪數需求精選合適商業店屋。",
      shPoint2: "可提供 2 至 3 間連棟店屋滿足大型分公司需求。",
      shPoint3: "協助安排現場看屋並直接與業主洽談條件。",
      shStickyTitle: "洽詢商業店屋",

      hsBadge: "企業主管與外派住宅",
      hsTitle: "巴淡島企業主管與員工住房",
      hsLead: "專為進駐巴淡島之廠長、外派工程師與企業團隊規劃的社區住宅，鄰近各大工業園區與 Batam Centre。",
      hsOverview1: "企業赴巴淡島設廠擴張時，為管理層、外派技術人員與團隊安排安全舒適的居所至關重要。PT. Tomberto Prima Sentosa (PT. TPS) 提供符合企業租賃規範的一站式 B2B 住房代尋服務。",
      hsOverview2: "可協助安排單戶高階主管住宅或同社區多戶員工宿舍，鄰近 Batam Centre 渡輪碼頭、Sukajadi 與工業區通勤主幹道。",
      hsSpec1T: "主管與外派住宅",
      hsSpec1D: "位於 24 小時封閉管理社區之現代住宅，安全寧靜、拎包入住。",
      hsSpec2T: "企業多戶配套租賃",
      hsSpec2D: "協調同一社區多戶房源，方便公司工程團隊與人員集中管理。",
      hsSpec3T: "通勤便利區位",
      hsSpec3D: "鄰近 Batam Centre、往返新加坡碼頭與各大工業園區幹道。",
      hsSpec4T: "企業租約與購置",
      hsSpec4D: "支援公司名義年度租賃合約或企業住宅資產購置。",
      hsPoint1: "與貴公司巴淡島廠房、倉庫或工業用地專案一站式整合服務。",
      hsPoint2: "嚴選環境維護良好、治安完善的指標住宅社區。",
      hsPoint3: "快速安排看房並協助與屋主簽訂企業合約。",
      hsStickyTitle: "洽詢企業住房"
    }
  };

  function showToast(message, variant) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = "toast" + (variant ? " toast-" + variant : "");
    requestAnimationFrame(() => toast.classList.add("is-shown"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2800);
  }

  function cleanPhone() {
    return String(cfg.whatsappNumber || "").replace(/\D/g, "");
  }

  function buildWaUrl(text) {
    return "https://wa.me/" + cleanPhone() + "?text=" + encodeURIComponent(text);
  }

  function buildMailtoUrl(subject, body) {
    return (
      "mailto:" +
      cfg.email +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body)
    );
  }

  function applyConfig() {
    const telHref = "tel:+" + cleanPhone();
    document
      .querySelectorAll("[data-brand-name]")
      .forEach((el) => (el.textContent = cfg.brandName));
    document
      .querySelectorAll("[data-agent-name]")
      .forEach((el) => (el.textContent = cfg.agentName));
    document
      .querySelectorAll("[data-phone-display]")
      .forEach((el) => (el.textContent = cfg.phoneDisplay));
    document
      .querySelectorAll("[data-email-display]")
      .forEach((el) => (el.textContent = cfg.email));
    document
      .querySelectorAll("[data-address-display]")
      .forEach((el) => (el.textContent = cfg.address));
    document
      .querySelectorAll("[data-email-link]")
      .forEach((el) =>
        el.setAttribute(
          "href",
          buildMailtoUrl("Property Inquiry - " + cfg.brandName, "")
        )
      );
    document
      .querySelectorAll("[data-tel-link]")
      .forEach((el) => el.setAttribute("href", telHref));

    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      const topic =
        el.getAttribute("data-wa-topic") || "Industrial Property Inquiry";
      const msg =
        "Hello " + cfg.brandName + ", I would like to inquire about: " + topic;
      el.setAttribute("href", buildWaUrl(msg));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    });

    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  function setLanguage(lang, notify) {
    const dict = translations[lang] || translations.en;
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang;

    const applyTexts = () => {
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key] !== undefined) {
          if (dict[key].includes("<")) {
            el.innerHTML = dict[key];
          } else {
            el.textContent = dict[key];
          }
        }
      });

      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (dict[key] !== undefined) {
          el.setAttribute("placeholder", dict[key]);
        }
      });
    };

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (notify) {
      document.body.classList.add("is-lang-switching");
      setTimeout(() => {
        applyTexts();
        requestAnimationFrame(() =>
          document.body.classList.remove("is-lang-switching")
        );
      }, 180);
      showToast(
        lang === "en"
          ? "Language: English"
          : lang === "zh"
          ? "語言：繁體中文"
          : "Bahasa: Indonesia"
      );
    } else {
      applyTexts();
    }

    try {
      localStorage.setItem("site_lang", lang);
    } catch (_) {}
  }

  function initLanguage() {
    if (document.body.getAttribute("data-fixed-lang") === "zh") {
      currentLang = "zh";
      document.querySelectorAll(".lang-btn").forEach((btn) => {
        const isZh = btn.getAttribute("data-lang") === "zh";
        btn.classList.toggle("active", isZh);
      });
      try {
        localStorage.setItem("site_lang", "zh");
      } catch (_) {}
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let saved = null;
    try {
      saved = localStorage.getItem("site_lang");
    } catch (_) {}

    const valid = ["en", "id", "zh"];
    const isDetailPage = Boolean(document.body.getAttribute("data-page"));
    const initial = valid.includes(urlLang)
      ? urlLang
      : valid.includes(saved) && (isDetailPage || saved !== "zh")
      ? saved
      : cfg.defaultLang || "en";

    setLanguage(initial, false);

    document.querySelectorAll("button.lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-lang");
        if (next !== currentLang) setLanguage(next, true);
      });
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.getAttribute("data-copy-type");
        const val = type === "email" ? cfg.email : cfg.phoneDisplay;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast(
          currentLang === "en"
            ? (type === "email" ? "Email copied: " : "Phone copied: ") + val
            : (type === "email" ? "Email disalin: " : "Nomor disalin: ") + val,
          "success"
        );
      });
    });
  }

  function initInquiryForm() {
    const form = document.getElementById("inquiry-form");
    const nameInput = document.getElementById("f-name");
    const emailBtn = document.getElementById("btn-send-email");
    if (!form || !nameInput) return;

    const submitWaBtn = form.querySelector('button[type="submit"]');

    nameInput.addEventListener("input", () => {
      nameInput.classList.remove("is-invalid");
      nameInput.classList.toggle("is-valid", nameInput.value.trim().length >= 2);
    });

    const getFormMessage = () => {
      const name = nameInput.value.trim();
      if (!name) {
        nameInput.classList.add("is-invalid");
        nameInput.focus();
        showToast(
          currentLang === "en"
            ? "Please enter your name or company."
            : "Mohon isi nama atau perusahaan Anda.",
          "error"
        );
        return null;
      }

      const need = document.getElementById("f-need").value;
      const notes = document.getElementById("f-message").value.trim() || "-";

      const body =
        currentLang === "en"
          ? [
              "Hello " + cfg.brandName + ",",
              "",
              "Name / Company: " + name,
              "Property Category: " + need,
              "Details: " + notes
            ].join("\n")
          : [
              "Halo " + cfg.brandName + ",",
              "",
              "Nama / Perusahaan: " + name,
              "Kategori Properti: " + need,
              "Detail: " + notes
            ].join("\n");

      return { need, body };
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getFormMessage();
      if (!data) return;

      const origText = submitWaBtn ? submitWaBtn.textContent : "";
      if (submitWaBtn) {
        submitWaBtn.classList.add("is-sent");
        submitWaBtn.textContent =
          currentLang === "en"
            ? "✓ Opening WhatsApp..."
            : "✓ Membuka WhatsApp...";
      }

      showToast(
        currentLang === "en" ? "Opening WhatsApp..." : "Membuka WhatsApp...",
        "success"
      );

      setTimeout(() => {
        window.open(buildWaUrl(data.body), "_blank", "noopener,noreferrer");
        if (submitWaBtn) {
          setTimeout(() => {
            submitWaBtn.classList.remove("is-sent");
            submitWaBtn.textContent = origText;
          }, 1500);
        }
      }, 300);
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const data = getFormMessage();
        if (!data) return;
        const origText = emailBtn.textContent;
        emailBtn.classList.add("is-sent");
        emailBtn.textContent =
          currentLang === "en" ? "✓ Opening Email..." : "✓ Membuka Email...";

        showToast(
          currentLang === "en"
            ? "Opening Email app..."
            : "Membuka aplikasi Email...",
          "success"
        );

        setTimeout(() => {
          window.location.href = buildMailtoUrl(
            data.need + " Inquiry",
            data.body
          );
          setTimeout(() => {
            emailBtn.classList.remove("is-sent");
            emailBtn.textContent = origText;
          }, 1500);
        }, 250);
      });
    }
  }

  function initVisualEffects() {
    // 1. Button ripple feedback
    document.querySelectorAll(".btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const ripple = document.createElement("span");
        ripple.className = "btn-ripple";
        ripple.style.width = ripple.style.height = size + "px";
        ripple.style.left = e.clientX - rect.left - size / 2 + "px";
        ripple.style.top = e.clientY - rect.top - size / 2 + "px";
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
      });
    });

    // 2. Cursor-tracking warm spotlight on cards
    document.querySelectorAll(".offer-card, .channel-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - rect.left + "px");
        card.style.setProperty("--my", e.clientY - rect.top + "px");
      });
    });

    // 3. Silky inertia-based 3D tilt on Hero Media (desktop mouse only)
    const heroMedia = document.querySelector(".hero-media, .detail-hero-media");
    if (heroMedia && window.matchMedia("(pointer: fine)").matches) {
      let tx = 0;
      let ty = 0;
      let cx = 0;
      let cy = 0;
      let rafId = null;

      const tick = () => {
        cx += (tx - cx) * 0.08;
        cy += (ty - cy) * 0.08;
        heroMedia.style.transform =
          "perspective(900px) rotateX(" +
          cy.toFixed(2) +
          "deg) rotateY(" +
          cx.toFixed(2) +
          "deg)";
        if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      heroMedia.addEventListener("mousemove", (e) => {
        const rect = heroMedia.getBoundingClientRect();
        tx = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
        ty = -((e.clientY - rect.top) / rect.height - 0.5) * 5;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });

      heroMedia.addEventListener("mouseleave", () => {
        tx = 0;
        ty = 0;
        if (!rafId) rafId = requestAnimationFrame(tick);
      });
    }

    // 4. Silky eased anchor scrolling for same-page hash links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const id = anchor.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();

        const startY = window.scrollY;
        const targetY =
          id === "#top"
            ? 0
            : Math.max(0, target.getBoundingClientRect().top + startY - 78);
        const distance = targetY - startY;
        const duration = Math.min(820, Math.max(420, Math.abs(distance) * 0.45));
        let startTime = null;

        const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);
        const step = (ts) => {
          if (!startTime) startTime = ts;
          const p = Math.min(1, (ts - startTime) / duration);
          window.scrollTo(0, startY + distance * easeOutQuint(p));
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    });
  }

  function initScrollEffects() {
    const header = document.querySelector(".site-header");
    const navLinks = Array.from(
      document.querySelectorAll(".main-nav a[href^='#']")
    );
    let sectionMap = [];
    let ticking = false;

    const measureLayout = () => {
      requestAnimationFrame(() => {
        sectionMap = navLinks
          .map((link) => {
            const el = document.querySelector(link.getAttribute("href"));
            return el ? { link, top: el.offsetTop - 150 } : null;
          })
          .filter(Boolean);
      });
    };

    const updateOnScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 12);

      if (sectionMap.length) {
        let activeLink = null;
        for (let i = 0; i < sectionMap.length; i++) {
          if (y >= sectionMap[i].top) activeLink = sectionMap[i].link;
        }
        navLinks.forEach((l) =>
          l.classList.toggle("is-active", l === activeLink)
        );
      }
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el, idx) => {
      el.style.transitionDelay = (idx % 3) * 75 + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.classList.add("is-visible");
              setTimeout(() => {
                el.style.transitionDelay = "";
              }, 850);
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );
      reveals.forEach((el) => observer.observe(el));
    }

    measureLayout();
    window.addEventListener("resize", measureLayout);
    window.addEventListener("orientationchange", () =>
      setTimeout(measureLayout, 160)
    );
    window.addEventListener("load", measureLayout);
  }

  applyConfig();
  initLanguage();
  initMobileMenu();
  initCopyButtons();
  initInquiryForm();
  initVisualEffects();
  initScrollEffects();
})();
