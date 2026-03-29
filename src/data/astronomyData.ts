export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  category: string;
  url?: string;
  isScraped?: boolean;
  isSummarized?: boolean;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: string;
  topics: {
    title: string;
    content: string;
  }[];
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
}

export const events: Event[] = [
  { id: 'e1', title: 'Hujan Meteor Lyrid', date: '2026-04-22', description: 'Puncak hujan meteor Lyrid, terlihat terbaik setelah tengah malam.' },
  { id: 'e2', title: 'Gerhana Bulan Sebagian', date: '2026-05-05', description: 'Gerhana bulan sebagian yang dapat diamati dari sebagian besar wilayah Asia.' },
  { id: 'e3', title: 'Oposisi Saturnus', date: '2026-07-20', description: 'Saturnus berada pada titik terdekat dengan Bumi, waktu terbaik untuk mengamati cincinnya.' }
];

export interface CelestialObject {
  name: string;
  type: 'Planet' | 'Constellation' | 'Galaxy' | 'Star' | 'Comet' | 'Black Hole' | 'Nebula' | 'Star Cluster' | 'Supernova Remnant';
  azimuth: number; // 0 to 360 degrees (North = 0, East = 90, South = 180, West = 270)
  altitude: number; // 0 to 90 degrees (Horizon = 0, Zenith = 90)
  ra: string; // Right Ascension
  dec: string; // Declination
  magnitude: number; // Apparent magnitude
  visibility: 'Mata Telanjang' | 'Binokular' | 'Teleskop'; // Visibility recommendation
  minBortle: number; // Minimum Bortle scale required to see it (1-9)
  color: string;
  description: string;
  distance: string;
  fact: string;
  size: number;
  discoveryDate?: string;
}

export interface Constellation {
  name: string;
  stars: string[]; // Names of stars to connect in order
}

export const constellations: Constellation[] = [
  {
    name: "Ursa Major",
    stars: ["Dubhe", "Merak", "Phecda", "Megrez", "Alioth", "Mizar", "Alkaid"]
  },
  {
    name: "Orion",
    stars: ["Betelgeuse", "Bellatrix", "Alnilam", "Alnitak", "Saiph", "Rigel", "Bellatrix"]
  },
  {
    name: "Crux",
    stars: ["Acrux", "Mimosa", "Gacrux", "Imai"]
  }
];

export const articles: Article[] = [
  {
    id: '1',
    title: 'Misteri Lubang Hitam Supermasif di Pusat Galaksi',
    excerpt: 'Penelitian terbaru mengungkapkan detail mengejutkan tentang Sagitarius A*, lubang hitam di pusat Bima Sakti kita.',
    content: 'Lubang hitam supermasif Sagitarius A* telah lama menjadi objek misteri. Dengan massa jutaan kali matahari, ia mengendalikan orbit bintang-bintang di sekitarnya. Observasi terbaru menggunakan Event Horizon Telescope memberikan gambaran lebih jelas tentang cakram akresi dan medan magnet kuat yang menyelimutinya...',
    date: '2026-03-25',
    image: 'https://picsum.photos/seed/blackhole/800/450',
    category: 'Deep Space'
  },
  {
    id: '2',
    title: 'Misi Artemis: Kembali ke Bulan',
    excerpt: 'NASA mempersiapkan pendaratan manusia pertama di kutub selatan bulan untuk mencari sumber air.',
    content: 'Misi Artemis bertujuan untuk membangun kehadiran manusia yang berkelanjutan di Bulan. Fokus utama adalah Kutub Selatan, di mana kawah-kawah yang selalu gelap diduga menyimpan es air yang krusial untuk bahan bakar dan oksigen bagi misi Mars di masa depan...',
    date: '2026-03-20',
    image: 'https://picsum.photos/seed/moon-mission/800/450',
    category: 'Exploration'
  },
  {
    id: '3',
    title: 'Fenomena Aurora Borealis yang Tak Biasa',
    excerpt: 'Badai geomagnetik tingkat tinggi menyebabkan cahaya utara terlihat hingga wilayah yang biasanya tidak terjangkau.',
    content: 'Aktivitas matahari yang meningkat dalam siklus 25 menyebabkan badai matahari yang lebih sering. Hal ini tidak hanya memukau pengamat langit dengan aurora yang indah tetapi juga menantang infrastruktur satelit dan komunikasi kita...',
    date: '2026-03-15',
    image: 'https://picsum.photos/seed/aurora/800/450',
    category: 'Phenomena'
  },
  {
    id: '4',
    title: 'James Webb Menemukan Galaksi Tertua',
    excerpt: 'Teleskop luar angkasa tercanggih ini berhasil menangkap cahaya dari galaksi yang terbentuk hanya beberapa ratus juta tahun setelah Big Bang.',
    content: 'Penemuan ini menantang teori kita tentang seberapa cepat galaksi pertama terbentuk di alam semesta. Galaksi-galaksi ini tampak lebih besar dan lebih matang daripada yang diperkirakan sebelumnya...',
    date: '2026-03-10',
    image: 'https://picsum.photos/seed/galaxy/800/450',
    category: 'Cosmology'
  }
];

export const learningModules: LearningModule[] = [
  {
    id: 'l1',
    title: 'Dasar Astronomi',
    description: 'Pelajari konsep dasar tentang alam semesta, bintang, dan planet.',
    icon: 'Telescope',
    topics: [
      {
        title: 'Apa itu Astronomi?',
        content: 'Astronomi adalah ilmu alam yang mempelajari benda langit dan fenomena yang terjadi di luar atmosfer Bumi. Ini mencakup pengamatan dan penjelasan tentang asal usul, evolusi, dan sifat fisik serta kimia dari objek seperti bintang, planet, komet, dan galaksi.'
      },
      {
        title: 'Sistem Tata Surya',
        content: 'Tata Surya kita terdiri dari Matahari sebagai pusatnya, dan semua objek yang terikat oleh gaya gravitasinya, termasuk delapan planet (Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus), planet kerdil seperti Pluto, puluhan bulan, dan jutaan asteroid, komet, serta meteoroid.'
      },
      {
        title: 'Jenis-jenis Bintang',
        content: 'Bintang diklasifikasikan berdasarkan suhu dan kecerahannya. Mulai dari katai merah yang kecil dan relatif dingin, hingga raksasa biru yang sangat panas dan masif. Matahari kita adalah bintang deret utama tipe-G (katai kuning). Bintang berevolusi seiring waktu, bisa berakhir sebagai katai putih, bintang neutron, atau lubang hitam.'
      },
      {
        title: 'Galaksi Kita',
        content: 'Bima Sakti (Milky Way) adalah galaksi spiral berpalang tempat Tata Surya kita berada. Diperkirakan mengandung 100 hingga 400 miliar bintang dan setidaknya jumlah planet yang sama. Pusat galaksi kita memiliki lubang hitam supermasif yang disebut Sagitarius A*.'
      }
    ]
  },
  {
    id: 'l2',
    title: 'Observasi Langit',
    description: 'Panduan cara mengamati benda langit dengan mata telanjang atau teleskop.',
    icon: 'Compass',
    topics: [
      {
        title: 'Mengenal Rasi Bintang',
        content: 'Rasi bintang adalah kelompok bintang yang tampak membentuk pola tertentu di langit malam. Sejak zaman kuno, manusia menggunakan rasi bintang untuk navigasi dan penanda musim. Beberapa rasi bintang yang terkenal antara lain Orion, Ursa Major, dan Crux (Gubuk Penceng).'
      },
      {
        title: 'Fase Bulan',
        content: 'Bulan tidak memancarkan cahayanya sendiri, melainkan memantulkan cahaya Matahari. Saat Bulan mengorbit Bumi, bagian yang tersinari Matahari dan terlihat dari Bumi berubah-ubah, menciptakan fase-fase bulan: Bulan Baru, Sabit, Perbani Awal, Cembung, Purnama, Susut, Perbani Akhir, dan Sabit Tua.'
      },
      {
        title: 'Mengamati Planet',
        content: 'Beberapa planet dapat dilihat dengan mata telanjang dan tampak seperti bintang yang sangat terang namun tidak berkelap-kelip. Venus sering terlihat di pagi atau sore hari. Jupiter dan Saturnus dapat diamati detailnya (seperti cincin Saturnus atau bulan Jupiter) menggunakan teleskop kecil.'
      },
      {
        title: 'Polusi Cahaya',
        content: 'Polusi cahaya adalah cahaya buatan berlebih di malam hari yang mengalahkan cahaya bintang, membuat langit malam tampak redup. Untuk observasi astronomi yang optimal, disarankan mencari lokasi yang jauh dari cahaya perkotaan, seperti pegunungan atau pedesaan.'
      }
    ]
  },
  {
    id: 'l3',
    title: 'Astrofisika Modern',
    description: 'Menyelami hukum fisika yang mengatur alam semesta.',
    icon: 'Atom',
    topics: [
      {
        title: 'Relativitas Umum',
        content: 'Teori Relativitas Umum Albert Einstein menjelaskan gravitasi bukan sebagai gaya tarik-menarik, melainkan sebagai kelengkungan ruang-waktu yang disebabkan oleh massa dan energi. Teori ini berhasil memprediksi fenomena seperti pembelokan cahaya oleh bintang dan keberadaan lubang hitam.'
      },
      {
        title: 'Materi Gelap',
        content: 'Materi gelap adalah jenis materi misterius yang tidak memancarkan, menyerap, atau memantulkan cahaya, sehingga tidak dapat dilihat secara langsung. Keberadaannya disimpulkan dari efek gravitasinya terhadap materi yang terlihat, seperti pergerakan bintang di galaksi.'
      },
      {
        title: 'Energi Gelap',
        content: 'Energi gelap adalah bentuk energi hipotetis yang meresap ke seluruh ruang angkasa dan cenderung mempercepat laju ekspansi alam semesta. Energi ini diperkirakan menyusun sekitar 68% dari total energi-massa alam semesta kita.'
      },
      {
        title: 'Evolusi Bintang',
        content: 'Bintang lahir dari awan gas dan debu (nebula). Mereka menghabiskan sebagian besar hidupnya dengan menggabungkan hidrogen menjadi helium di intinya. Ketika bahan bakar habis, bintang akan mengembang menjadi raksasa merah, lalu melepaskan lapisan luarnya, dan intinya akan runtuh menjadi katai putih, bintang neutron, atau lubang hitam, tergantung pada massa awalnya.'
      }
    ]
  },
  {
    id: 'l4',
    title: 'Kosmologi',
    description: 'Asal usul dan nasib akhir dari seluruh alam semesta.',
    icon: 'Orbit',
    topics: [
      {
        title: 'Big Bang Theory',
        content: 'Teori Big Bang adalah model kosmologi yang paling diterima secara luas tentang asal usul alam semesta. Teori ini menyatakan bahwa alam semesta dimulai dari keadaan yang sangat padat dan panas sekitar 13,8 miliar tahun yang lalu, dan terus mengembang hingga saat ini.'
      },
      {
        title: 'Ekspansi Alam Semesta',
        content: 'Pengamatan menunjukkan bahwa galaksi-galaksi bergerak saling menjauh, yang berarti ruang itu sendiri sedang mengembang. Penemuan ini pertama kali dilakukan oleh Edwin Hubble pada tahun 1920-an, dan kemudian diperkuat dengan penemuan bahwa ekspansi ini semakin cepat.'
      },
      {
        title: 'Radiasi Latar Kosmik',
        content: 'Cosmic Microwave Background (CMB) adalah radiasi sisa dari Big Bang yang memenuhi seluruh alam semesta. Penemuan CMB pada tahun 1965 merupakan bukti kuat yang mendukung Teori Big Bang dan memberikan gambaran tentang kondisi alam semesta awal.'
      },
      {
        title: 'Multiverse',
        content: 'Multiverse (multisemesta) adalah gagasan hipotetis bahwa alam semesta kita mungkin bukan satu-satunya yang ada, melainkan bagian dari kumpulan alam semesta yang tak terhitung jumlahnya. Konsep ini muncul dari beberapa teori fisika modern, seperti mekanika kuantum dan teori dawai, meskipun belum ada bukti empiris yang mendukungnya.'
      }
    ]
  },
  {
    id: 'l5',
    title: 'Sejarah Astronomi',
    description: 'Jelajahi bagaimana manusia memahami langit dari zaman kuno hingga modern.',
    icon: 'History',
    topics: [
      {
        title: 'Astronomi Kuno',
        content: 'Peradaban kuno seperti Babilonia, Mesir, dan Yunani menggunakan pengamatan langit untuk navigasi, pertanian, dan ritual keagamaan. Mereka memetakan rasi bintang dan melacak pergerakan planet.'
      },
      {
        title: 'Revolusi Copernicus',
        content: 'Nicolaus Copernicus mengusulkan model heliosentris, di mana Matahari berada di pusat Tata Surya, menggantikan model geosentris (Bumi sebagai pusat) yang telah lama diyakini.'
      },
      {
        title: 'Era Teleskop',
        content: 'Galileo Galilei adalah orang pertama yang menggunakan teleskop untuk mengamati langit secara sistematis. Ia menemukan bulan-bulan Jupiter, fase Venus, dan kawah di Bulan, yang memperkuat model heliosentris.'
      },
      {
        title: 'Astronomi Modern',
        content: 'Dengan penemuan spektroskopi, radio astronomi, dan teleskop ruang angkasa seperti Hubble dan James Webb, kita kini dapat mempelajari komposisi kimia bintang, galaksi jauh, dan asal usul alam semesta dengan detail yang belum pernah ada sebelumnya.'
      }
    ]
  }
];

export const celestialObjects: CelestialObject[] = [
  { 
    name: 'Komet Halley', 
    type: 'Comet', 
    azimuth: 80, 
    altitude: 80, 
    ra: '10h 20m 00s',
    dec: '+15° 00\' 00"',
    magnitude: 4.0,
    visibility: 'Binokular',
    minBortle: 4,
    color: '#A0E8FF',
    description: 'Komet periodik terkenal yang dapat terlihat dari Bumi setiap 75-76 tahun. Terdiri dari debu, es, dan gas yang membeku.',
    distance: 'Bervariasi (0.6 - 35 AU)',
    fact: 'Komet Halley terakhir terlihat di bagian dalam Tata Surya pada tahun 1986 dan akan muncul kembali pada pertengahan 2061.',
    size: 3,
    discoveryDate: '240 SM (Catatan pertama), 1758 (Dikonfirmasi periodik)'
  },
  { 
    name: 'Merkurius', 
    type: 'Planet', 
    azimuth: 260, 
    altitude: 15, 
    ra: '03h 32m 10s',
    dec: '+19° 12\' 30"',
    magnitude: -0.1,
    visibility: 'Mata Telanjang',
    minBortle: 7,
    color: '#A5A5A5',
    description: 'Planet terkecil dan terdekat dengan Matahari di Tata Surya kita. Permukaannya dipenuhi kawah mirip dengan Bulan kita.',
    distance: '77 juta km',
    fact: 'Suhu permukaannya bisa mencapai 430°C di siang hari dan turun drastis hingga -180°C di malam hari.',
    size: 3
  },
  { 
    name: 'Venus', 
    type: 'Planet', 
    azimuth: 245, 
    altitude: 25, 
    ra: '05h 15m 20s',
    dec: '+24° 05\' 15"',
    magnitude: -4.4,
    visibility: 'Mata Telanjang',
    minBortle: 9,
    color: '#E3BB76',
    description: 'Planet kedua dari Matahari, sering disebut "Bintang Kejora" atau "Bintang Senja". Ukurannya hampir sama dengan Bumi.',
    distance: '41 juta km',
    fact: 'Venus adalah planet terpanas di Tata Surya kita karena efek rumah kaca yang ekstrem dari atmosfer tebalnya.',
    size: 6
  },
  { 
    name: 'Mars', 
    type: 'Planet', 
    azimuth: 180, 
    altitude: 65, 
    ra: '05h 55m 10s',
    dec: '+23° 23\' 26"',
    magnitude: -2.0,
    visibility: 'Mata Telanjang',
    minBortle: 8,
    color: '#E27B58',
    description: 'Dikenal sebagai Planet Merah karena kandungan oksida besi (karat) di permukaannya. Target utama eksplorasi manusia di masa depan.',
    distance: '78 juta km',
    fact: 'Mars memiliki gunung berapi terbesar di Tata Surya, Olympus Mons, yang tingginya tiga kali lipat Gunung Everest.',
    size: 4
  },
  { 
    name: 'Jupiter', 
    type: 'Planet', 
    azimuth: 130, 
    altitude: 55, 
    ra: '02h 15m 45s',
    dec: '+11° 30\' 15"',
    magnitude: -2.7,
    visibility: 'Mata Telanjang',
    minBortle: 8,
    color: '#D39C7E',
    description: 'Planet terbesar di Tata Surya kita, sebuah raksasa gas yang sebagian besar terdiri dari hidrogen dan helium.',
    distance: '628 juta km',
    fact: 'Bintik Merah Raksasa di Jupiter adalah badai raksasa yang telah berlangsung selama lebih dari 300 tahun.',
    size: 5
  },
  { 
    name: 'Saturnus', 
    type: 'Planet', 
    azimuth: 100, 
    altitude: 35, 
    ra: '22h 30m 15s',
    dec: '-10° 05\' 40"',
    magnitude: 0.5,
    visibility: 'Mata Telanjang',
    minBortle: 7,
    color: '#C5AB6E',
    description: 'Raksasa gas kedua terbesar, sangat terkenal karena sistem cincinnya yang spektakuler dan luas.',
    distance: '1.2 miliar km',
    fact: 'Cincin Saturnus sebagian besar terbuat dari miliaran bongkahan es dan batuan yang mengorbit planet tersebut.',
    size: 4
  },
  { 
    name: 'Orion', 
    type: 'Constellation', 
    azimuth: 210, 
    altitude: 45, 
    ra: '05h 35m 17s',
    dec: '-05° 23\' 28"',
    magnitude: 0.4,
    visibility: 'Mata Telanjang',
    minBortle: 6,
    color: '#FFFFFF',
    description: 'Salah satu rasi bintang paling menonjol dan mudah dikenali di langit malam di seluruh dunia.',
    distance: 'Beragam (Ratusan hingga ribuan tahun cahaya)',
    fact: 'Sabuk Orion terdiri dari tiga bintang terang yang sejajar: Alnitak, Alnilam, dan Mintaka.',
    size: 3
  },
  { 
    name: 'Andromeda', 
    type: 'Galaxy', 
    azimuth: 320, 
    altitude: 50, 
    ra: '00h 42m 44s',
    dec: '+41° 16\' 09"',
    magnitude: 3.4,
    visibility: 'Mata Telanjang',
    minBortle: 4,
    color: '#A0C4FF',
    description: 'Galaksi spiral terdekat dengan Bima Sakti kita dan objek terjauh yang bisa dilihat dengan mata telanjang.',
    distance: '2.5 juta tahun cahaya',
    fact: 'Andromeda sedang bergerak mendekati Bima Sakti dan diperkirakan akan bertabrakan dalam 4.5 miliar tahun.',
    size: 8
  },
  { 
    name: 'Sirius', 
    type: 'Star', 
    azimuth: 195, 
    altitude: 30, 
    ra: '06h 45m 08.9s',
    dec: '-16° 42\' 58"',
    magnitude: -1.46,
    visibility: 'Mata Telanjang',
    minBortle: 9,
    color: '#E0F7FA',
    description: 'Bintang paling terang di langit malam, terletak di rasi bintang Canis Major.',
    distance: '8.6 tahun cahaya',
    fact: 'Sirius sebenarnya adalah sistem bintang ganda, terdiri dari bintang deret utama (Sirius A) dan katai putih (Sirius B).',
    size: 5
  },
  // Ursa Major Stars
  { name: 'Dubhe', type: 'Star', azimuth: 340, altitude: 60, ra: '11h 03m', dec: '+61° 45\'', magnitude: 1.8, visibility: 'Mata Telanjang', minBortle: 8, color: '#FFD27D', description: 'Bintang paling terang kedua di rasi bintang Ursa Major.', distance: '123 tahun cahaya', fact: 'Dubhe adalah salah satu dari dua bintang penunjuk yang membantu menemukan Bintang Utara (Polaris).', size: 3 },
  { name: 'Merak', type: 'Star', azimuth: 345, altitude: 55, ra: '11h 01m', dec: '+56° 22\'', magnitude: 2.3, visibility: 'Mata Telanjang', minBortle: 8, color: '#FFFFFF', description: 'Bintang di rasi bintang Ursa Major.', distance: '79 tahun cahaya', fact: 'Merak adalah bintang penunjuk lainnya yang digunakan untuk menemukan Polaris.', size: 2.8 },
  { name: 'Phecda', type: 'Star', azimuth: 350, altitude: 50, ra: '11h 53m', dec: '+53° 41\'', magnitude: 2.4, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang di bagian bawah "gayung" Ursa Major.', distance: '83 tahun cahaya', fact: 'Phecda adalah bintang deret utama tipe-A yang panas.', size: 2.5 },
  { name: 'Megrez', type: 'Star', azimuth: 355, altitude: 55, ra: '12h 15m', dec: '+57° 01\'', magnitude: 3.3, visibility: 'Mata Telanjang', minBortle: 8, color: '#FFFFFF', description: 'Bintang paling redup dari tujuh bintang utama di Gayung Besar.', distance: '80 tahun cahaya', fact: 'Megrez terletak di titik di mana pegangan gayung bertemu dengan mangkuknya.', size: 2 },
  { name: 'Alioth', type: 'Star', azimuth: 5, altitude: 60, ra: '12h 54m', dec: '+55° 57\'', magnitude: 1.8, visibility: 'Mata Telanjang', minBortle: 8, color: '#FFFFFF', description: 'Bintang paling terang di rasi bintang Ursa Major.', distance: '81 tahun cahaya', fact: 'Alioth adalah bintang yang paling sering digunakan untuk navigasi di Ursa Major.', size: 3.2 },
  { name: 'Mizar', type: 'Star', azimuth: 10, altitude: 65, ra: '13h 23m', dec: '+54° 55\'', magnitude: 2.2, visibility: 'Mata Telanjang', minBortle: 8, color: '#FFFFFF', description: 'Bintang ganda yang terkenal di pegangan Gayung Besar.', distance: '78 tahun cahaya', fact: 'Mizar memiliki pendamping visual bernama Alcor, yang sering digunakan sebagai tes ketajaman mata.', size: 2.7 },
  { name: 'Alkaid', type: 'Star', azimuth: 15, altitude: 70, ra: '13h 47m', dec: '+49° 18\'', magnitude: 1.9, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang di ujung pegangan Gayung Besar.', distance: '101 tahun cahaya', fact: 'Alkaid adalah salah satu bintang terpanas yang bisa dilihat dengan mata telanjang.', size: 3 },
  // Orion Stars
  { name: 'Betelgeuse', type: 'Star', azimuth: 200, altitude: 40, ra: '05h 55m', dec: '+07° 24\'', magnitude: 0.5, visibility: 'Mata Telanjang', minBortle: 9, color: '#FF4B4B', description: 'Bintang superraksasa merah di rasi bintang Orion.', distance: '642 tahun cahaya', fact: 'Betelgeuse adalah salah satu bintang terbesar yang diketahui and diperkirakan akan menjadi supernova.', size: 4.5 },
  { name: 'Bellatrix', type: 'Star', azimuth: 220, altitude: 40, ra: '05h 25m', dec: '+06° 20\'', magnitude: 1.6, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang raksasa biru di rasi bintang Orion.', distance: '243 tahun cahaya', fact: 'Bellatrix dikenal sebagai "Bintang Prajurit Wanita".', size: 3 },
  { name: 'Alnitak', type: 'Star', azimuth: 210, altitude: 45, ra: '05h 40m', dec: '-01° 56\'', magnitude: 1.7, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang paling timur di Sabuk Orion.', distance: '1260 tahun cahaya', fact: 'Alnitak sebenarnya adalah sistem bintang tiga.', size: 2.8 },
  { name: 'Alnilam', type: 'Star', azimuth: 212, altitude: 45, ra: '05h 36m', dec: '-01° 12\'', magnitude: 1.7, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang tengah di Sabuk Orion.', distance: '2000 tahun cahaya', fact: 'Alnilam adalah bintang superraksasa biru yang sangat bercahaya.', size: 3 },
  { name: 'Saiph', type: 'Star', azimuth: 205, altitude: 35, ra: '05h 47m', dec: '-09° 40\'', magnitude: 2.1, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang di sudut tenggara rasi bintang Orion.', distance: '650 tahun cahaya', fact: 'Saiph adalah bintang superraksasa biru yang panas.', size: 2.8 },
  { name: 'Rigel', type: 'Star', azimuth: 215, altitude: 35, ra: '05h 14m', dec: '-08° 12\'', magnitude: 0.1, visibility: 'Mata Telanjang', minBortle: 9, color: '#A0C4FF', description: 'Bintang paling terang di rasi bintang Orion.', distance: '863 tahun cahaya', fact: 'Rigel adalah sistem bintang yang terdiri dari setidaknya empat bintang.', size: 4.2 },
  // Crux Stars
  { name: 'Acrux', type: 'Star', azimuth: 175, altitude: 20, ra: '12h 26m', dec: '-63° 05\'', magnitude: 0.8, visibility: 'Mata Telanjang', minBortle: 9, color: '#A0C4FF', description: 'Bintang paling terang di rasi bintang Crux.', distance: '321 tahun cahaya', fact: 'Acrux adalah bintang ganda and merupakan bintang paling selatan dari rasi bintang Crux.', size: 3.5 },
  { name: 'Mimosa', type: 'Star', azimuth: 170, altitude: 22, ra: '12h 47m', dec: '-59° 41\'', magnitude: 1.3, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang paling terang kedua di rasi bintang Crux.', distance: '280 tahun cahaya', fact: 'Mimosa juga dikenal sebagai Becrux.', size: 3.2 },
  { name: 'Gacrux', type: 'Star', azimuth: 180, altitude: 25, ra: '12h 31m', dec: '-57° 06\'', magnitude: 1.6, visibility: 'Mata Telanjang', minBortle: 8, color: '#FF4B4B', description: 'Bintang raksasa merah di rasi bintang Crux.', distance: '88 tahun cahaya', fact: 'Gacrux adalah bintang raksasa merah terdekat dengan Bumi.', size: 3.4 },
  { name: 'Imai', type: 'Star', azimuth: 185, altitude: 22, ra: '12h 15m', dec: '-58° 44\'', magnitude: 2.8, visibility: 'Mata Telanjang', minBortle: 8, color: '#A0C4FF', description: 'Bintang di rasi bintang Crux.', distance: '345 tahun cahaya', fact: 'Imai adalah bintang variabel tipe Beta Cephei.', size: 2.5 },
  // Black Holes
  { 
    name: 'Sagitarius A*', 
    type: 'Black Hole', 
    azimuth: 175, 
    altitude: 40, 
    ra: '17h 45m 40s', 
    dec: '-29° 00\' 28"', 
    magnitude: 20, 
    visibility: 'Teleskop', 
    minBortle: 1, 
    color: '#000000', 
    description: 'Lubang hitam supermasif di pusat galaksi Bima Sakti kita.', 
    distance: '26.000 tahun cahaya', 
    fact: 'Meskipun tidak memancarkan cahaya, keberadaannya diketahui dari pergerakan bintang-bintang di sekitarnya.', 
    size: 2 
  },
  { 
    name: 'Messier 87*', 
    type: 'Black Hole', 
    azimuth: 120, 
    altitude: 45, 
    ra: '12h 30m 49s', 
    dec: '+12° 23\' 28"', 
    magnitude: 20, 
    visibility: 'Teleskop', 
    minBortle: 1, 
    color: '#000000', 
    description: 'Lubang hitam pertama yang pernah difoto, terletak di pusat galaksi Messier 87.', 
    distance: '55 juta tahun cahaya', 
    fact: 'Massanya diperkirakan 6,5 miliar kali massa Matahari.', 
    size: 1.5 
  },
  // Nebulae
  { 
    name: 'Nebula Orion', 
    type: 'Nebula', 
    azimuth: 210, 
    altitude: 42, 
    ra: '05h 35m 17s', 
    dec: '-05° 23\' 28"', 
    magnitude: 4.0, 
    visibility: 'Mata Telanjang', 
    minBortle: 5, 
    color: '#FF69B4', 
    description: 'Salah satu nebula paling terang, tempat lahirnya bintang-bintang baru.', 
    distance: '1.344 tahun cahaya', 
    fact: 'Nebula ini dapat dilihat dengan mata telanjang sebagai titik kabur di bawah Sabuk Orion.', 
    size: 7 
  },
  { 
    name: 'Nebula Kepiting', 
    type: 'Nebula', 
    azimuth: 225, 
    altitude: 50, 
    ra: '05h 34m 31s', 
    dec: '+22° 00\' 52"', 
    magnitude: 8.4, 
    visibility: 'Binokular', 
    minBortle: 4, 
    color: '#FF4500', 
    description: 'Sisa supernova yang meledak pada tahun 1054 Masehi.', 
    distance: '6.500 tahun cahaya', 
    fact: 'Di pusatnya terdapat pulsar yang berputar 30 kali per detik.', 
    size: 5 
  },
  { 
    name: 'Nebula Cincin', 
    type: 'Nebula', 
    azimuth: 45, 
    altitude: 60, 
    ra: '18h 53m 35s', 
    dec: '+33° 01\' 45"', 
    magnitude: 8.8, 
    visibility: 'Teleskop', 
    minBortle: 4, 
    color: '#00FFFF', 
    description: 'Nebula planeter yang indah di rasi bintang Lyra.', 
    distance: '2.300 tahun cahaya', 
    fact: 'Terbentuk ketika bintang mirip Matahari melepaskan lapisan luarnya di akhir hidupnya.', 
    size: 4 
  },
  // Star Clusters
  {
    name: 'Pleiades (M45)',
    type: 'Star Cluster',
    azimuth: 250,
    altitude: 55,
    ra: '03h 47m 24s',
    dec: '+24° 07\' 00"',
    magnitude: 1.6,
    visibility: 'Mata Telanjang',
    minBortle: 6,
    color: '#A0C4FF',
    description: 'Gugus bintang terbuka yang paling jelas terlihat dengan mata telanjang.',
    distance: '444 tahun cahaya',
    fact: 'Juga dikenal sebagai "Tujuh Bersaudara", meskipun ada ratusan bintang di dalamnya.',
    size: 6
  },
  // Supernova Remnants
  {
    name: 'Cassiopeia A',
    type: 'Supernova Remnant',
    azimuth: 340,
    altitude: 40,
    ra: '23h 23m 24s',
    dec: '+58° 48\' 54"',
    magnitude: 15,
    visibility: 'Teleskop',
    minBortle: 1,
    color: '#FFD700',
    description: 'Sisa-sisa ledakan bintang masif yang terjadi sekitar 300 tahun lalu.',
    distance: '11.000 tahun cahaya',
    fact: 'Salah satu sumber radio terkuat di luar tata surya kita.',
    size: 3
  },
  {
    name: 'Galaksi Sombrero (M104)',
    type: 'Galaxy',
    azimuth: 160,
    altitude: 35,
    ra: '12h 39m 59s',
    dec: '-11° 37\' 23"',
    magnitude: 8.0,
    visibility: 'Teleskop',
    minBortle: 3,
    color: '#F0F8FF',
    description: 'Galaksi spiral yang terlihat dari samping, menyerupai topi Sombrero.',
    distance: '29 juta tahun cahaya',
    fact: 'Memiliki inti yang sangat terang dan jalur debu yang sangat menonjol.',
    size: 5
  },
  {
    name: 'Nebula Elang (M16)',
    type: 'Nebula',
    azimuth: 190,
    altitude: 25,
    ra: '18h 18m 48s',
    dec: '-13° 49\' 00"',
    magnitude: 6.0,
    visibility: 'Binokular',
    minBortle: 4,
    color: '#FF7F50',
    description: 'Rumah bagi "Pilar Penciptaan" yang terkenal, tempat pembentukan bintang masif.',
    distance: '7.000 tahun cahaya',
    fact: 'Pilar-pilar tersebut adalah kolom gas dan debu antarbintang yang sangat dingin.',
    size: 6
  },
  {
    name: 'Omega Centauri',
    type: 'Star Cluster',
    azimuth: 185,
    altitude: 15,
    ra: '13h 26m 45s',
    dec: '-47° 28\' 37"',
    magnitude: 3.9,
    visibility: 'Mata Telanjang',
    minBortle: 5,
    color: '#FFFACD',
    description: 'Gugus bola terbesar dan paling terang di Bima Sakti.',
    distance: '15.800 tahun cahaya',
    fact: 'Berisi sekitar 10 juta bintang dan mungkin merupakan inti dari galaksi kerdil yang tertelan Bima Sakti.',
    size: 7
  }
];
