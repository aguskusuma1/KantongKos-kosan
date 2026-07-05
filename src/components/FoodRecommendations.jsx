import { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  Utensils, MapPin, Flame, Coffee, Pizza, ShoppingBag, Star, Leaf, X, 
  ExternalLink, BadgeCheck, Search, ChefHat, BookOpen, Info, Clock, Coins 
} from 'lucide-react';
import { speakText } from '../lib/tts';

// Static Recipes Data - Room temp friendly, budget, easy ingredients (20 Recipes)
const recipes = [
  {
    id: 1,
    name: 'Orak-Arik Telur Tempe Tahu',
    cost: 'Rp 8.000 - Rp 10.000',
    servings: '1-2 Porsi',
    tags: ['Telur', 'Tahu', 'Tempe'],
    time: '15 Menit',
    desc: 'Orak-arik protein komplit yang gurih dan lezat. Bahan awet disimpan tanpa kulkas.',
    ingredients: [
      '2 butir telur ayam',
      '1/2 papan tempe (potong dadu kecil)',
      '2 buah tahu putih (potong dadu kecil)',
      '2 siung bawang putih (iris tipis)',
      '3 siung bawang merah (iris tipis)',
      '3 buah cabai rawit (iris tipis)',
      '2 sdm kecap manis',
      'Garam, penyedap rasa, dan lada bubuk secukupnya',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Goreng tahu dan tempe setengah matang terlebih dahulu agar tidak mudah hancur saat diaduk, lalu tiriskan.',
      'Panaskan sedikit minyak, tumis bawang merah, bawang putih, dan cabai rawit hingga harum dan layu.',
      'Sisihkan tumisan bumbu ke pinggir wajan, masukkan telur. Orak-arik telur hingga matang bergumpal.',
      'Masukkan tahu dan tempe goreng setengah matang tadi, lalu aduk rata dengan telur.',
      'Tambahkan kecap manis, garam, penyedap rasa, dan sedikit lada bubuk. Aduk rata hingga meresap.',
      'Angkat dan sajikan selagi hangat.'
    ],
    fridgeFreeTips: 'Tahu putih rentan asam di suhu ruang. Untuk menyimpannya seharian tanpa kulkas, rendam tahu dalam wadah berisi air bersih dingin dan ganti airnya setiap 12 jam. Telur dan tempe aman disimpan di suhu ruang kering.'
  },
  {
    id: 2,
    name: 'Tumis Kangkung Tempe Gurih',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '1-2 Porsi',
    tags: ['Tempe', 'Sayur'],
    time: '10 Menit',
    desc: 'Sayuran segar dipadu tempe goreng renyah yang cepat disajikan dan padat gizi.',
    ingredients: [
      '1 ikat kangkung (siangi daun dan batang muda)',
      '1/2 papan tempe (potong dadu)',
      '3 siung bawang merah (iris tipis)',
      '2 siung bawang putih (iris tipis)',
      '3 buah cabai merah (iris serong)',
      '1 sdm saus tiram',
      '1/2 sdt garam & 1/2 sdt gula',
      '50 ml air',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Goreng tempe dadu sampai matang kekuningan, tiriskan.',
      'Tumis bawang putih, bawang merah, dan cabai merah dengan sedikit minyak hingga harum.',
      'Masukkan kangkung dan tempe goreng, aduk cepat.',
      'Tambahkan saus tiram, garam, gula, dan tuangkan air sedikit.',
      'Masak dengan api besar selama 2-3 menit saja agar kangkung tetap renyah dan berwarna hijau segar. Angkat segera.'
    ],
    fridgeFreeTips: 'Kangkung cepat layu. Bungkus batang kangkung dengan tisu basah atau kertas koran lembap, simpan di tempat sejuk terlindung dari matahari langsung, dan masak maksimal 24 jam setelah dibeli.'
  },
  {
    id: 3,
    name: 'Tahu Telur Bumbu Kecap Kacang',
    cost: 'Rp 7.000 - Rp 9.000',
    servings: '1 Porsi',
    tags: ['Telur', 'Tahu'],
    time: '15 Menit',
    desc: 'Tahu telur dadar khas Jawa Timur disiram saus kacang kecap yang gurih-manis mantap.',
    ingredients: [
      '1 butir telur ayam',
      '1 buah tahu putih sedang (potong dadu kecil)',
      'Segenggam tauge (rendam air panas sebentar, tiriskan)',
      '2 sdm kacang tanah goreng',
      '1 siung bawang putih (goreng utuh)',
      '2 buah cabai rawit (goreng utuh)',
      '3 sdm kecap manis',
      'Secukupnya garam & air matang hangat',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Kocok telur bersama sedikit garam, masukkan potongan tahu putih. Aduk rata.',
      'Goreng adonan tahu telur di wajan datar hingga kedua sisinya matang kecokelatan. Angkat, taruh di piring.',
      'Untuk saus: Ulek kacang tanah goreng, bawang putih goreng, cabai rawit, dan garam hingga halus.',
      'Tambahkan kecap manis dan air hangat sedikit demi sedikit sambil diulek rata hingga bumbu mengental.',
      'Siram bumbu kacang di atas tahu telur goreng, taburi tauge di atasnya. Siap disajikan.'
    ],
    fridgeFreeTips: 'Kacang tanah goreng, kecap manis, bawang putih, dan cabai tahan lama disimpan di wadah kering. Tahu disimpan di wadah dengan rendaman air bersih dingin.'
  },
  {
    id: 4,
    name: 'Semur Tahu Tempe Sederhana',
    cost: 'Rp 8.000 - Rp 10.000',
    servings: '2 Porsi',
    tags: ['Tahu', 'Tempe'],
    time: '25 Menit',
    desc: 'Lauk semur manis gurih yang meresap sempurna. Tahan disimpan untuk dimakan seharian.',
    ingredients: [
      '1 papan tempe (potong segitiga/kotak)',
      '4 buah tahu putih (potong diagonal)',
      '4 siung bawang merah (iris tipis)',
      '2 siung bawang putih (iris tipis)',
      '4 sdm kecap manis',
      '1 lembar daun salam & 1 batang serai (memarkan)',
      '1/2 sdt ketumbar bubuk',
      'Garam, gula pasir, kaldu bubuk secukupnya',
      '300 ml air',
      'Minyak secukupnya untuk menumis'
    ],
    steps: [
      'Goreng tahu dan tempe setengah matang agar berkulit tapi jangan terlalu kering, tiriskan.',
      'Tumis bawang putih, bawang merah, daun salam, dan serai di panci kecil sampai harum.',
      'Tuangkan air, lalu tambahkan kecap manis, ketumbar bubuk, garam, gula, dan kaldu bubuk. Aduk rata.',
      'Masukkan tahu dan tempe goreng. Kecilkan api kompor.',
      'Masak perlahan hingga air menyusut setengahnya dan meresap ke tahu tempe (sekitar 15-20 menit). Angkat.'
    ],
    fridgeFreeTips: 'Kandungan gula dan kecap dalam semur bertindak sebagai pengawet alami. Masakan ini awet disimpan seharian di suhu ruang kos, cukup panaskan kembali di sore hari jika ingin dikonsumsi lagi.'
  },
  {
    id: 5,
    name: 'Telur Dadar Sayur Tebal',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Telur', 'Sayur'],
    time: '15 Menit',
    desc: 'Dadar telur yang tebal dan montok dengan isian parutan wortel dan kol yang kaya serat.',
    ingredients: [
      '3 butir telur ayam',
      '1 buah wortel kecil (parut kasar)',
      '1 lembar kol / kubis (iris tipis halus)',
      '1 batang daun bawang (iris halus)',
      '3 siung bawang merah (iris tipis)',
      '1 sdm tepung terigu (larutkan dengan 1 sdm air)',
      'Garam, merica, penyedap rasa secukupnya',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Kocok telur bersama larutan tepung terigu, garam, merica, dan penyedap rasa hingga merata.',
      'Masukkan wortel parut, irisan kol, daun bawang, dan bawang merah. Aduk hingga rata.',
      'Panaskan minyak agak banyak dalam wajan dengan api sedang-kecil.',
      'Tuang adonan telur dan sayur, ratakan. Tutup wajan sebentar agar bagian dalam matang sempurna.',
      'Balik telur dengan hati-hati setelah bagian bawahnya kering kecokelatan. Masak hingga matang merata.'
    ],
    fridgeFreeTips: 'Wortel dan kol merupakan sayuran keras yang sangat tahan disimpan di suhu ruang berhari-hari. Taruh di wadah terbuka dengan sirkulasi udara baik agar tidak lembap dan membusuk.'
  },
  {
    id: 6,
    name: 'Sayur Bening Bayam Wortel',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2 Porsi',
    tags: ['Sayur'],
    time: '10 Menit',
    desc: 'Sup sayur bening yang menyegarkan tubuh, murah meriah, dan sangat mudah dibuat.',
    ingredients: [
      '1 ikat bayam segar (siangi daunnya)',
      '1 buah wortel (kupas, iris bulat tipis)',
      '3 siung bawang merah (iris tipis)',
      '2 ruas jari temu kunci (memarkan)',
      '1 sdt garam & 1 sdt gula pasir',
      '400 ml air'
    ],
    steps: [
      'Didihkan air di panci, masukkan irisan bawang merah dan temu kunci hingga harum.',
      'Masukkan irisan wortel terlebih dahulu karena teksturnya keras. Masak sampai setengah empuk.',
      'Masukkan bayam, lalu masukkan garam dan gula pasir. Aduk rata.',
      'Masak sebentar saja (sekitar 1-2 menit setelah mendidih kembali) agar bayam tetap hijau segar dan nutrisinya optimal. Angkat.'
    ],
    fridgeFreeTips: 'Sayur bayam yang sudah matang tidak boleh dikonsumsi atau dihangatkan kembali setelah lewat dari 5 jam karena kandungan zat kimianya dapat bereaksi dengan udara. Masak secukupnya untuk sekali makan. Simpan bayam mentah terbungkus kertas kering.'
  },
  {
    id: 7,
    name: 'Tempe Mendoan Gurih Sederhana',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2-3 Porsi',
    tags: ['Tempe'],
    time: '15 Menit',
    desc: 'Tempe goreng tepung khas Banyumas wangi daun bawang, renyah di luar dan lembut di dalam.',
    ingredients: [
      '1 papan tempe (iris tipis lebar)',
      '100 gram tepung terigu',
      '2 sdm tepung beras (agar renyah)',
      '1 batang daun bawang (iris halus)',
      '150 ml air dingin',
      '2 siung bawang putih (haluskan)',
      '1 sdt ketumbar bubuk',
      '1/2 sdt kunyit bubuk',
      'Secukupnya garam, lada bubuk, kaldu bubuk',
      'Minyak untuk menggoreng'
    ],
    steps: [
      'Campurkan tepung terigu, tepung beras, daun bawang, dan bumbu halus dalam wadah.',
      'Tuangkan air dingin sedikit demi sedikit sambil diaduk hingga menjadi adonan kental merata.',
      'Celupkan lembaran tempe tipis ke dalam adonan tepung hingga rata.',
      'Goreng tempe dalam minyak panas dengan api sedang sebentar saja hingga tepung matang kekuningan (tidak sampai garing kering).',
      'Angkat, tiriskan, dan sajikan selagi hangat.'
    ],
    fridgeFreeTips: 'Tempe dan daun bawang awet disimpan di suhu ruang selama 1-2 hari. Tepung terigu dan bumbu kering sangat awet berbulan-bulan di wadah rapat kering.'
  },
  {
    id: 8,
    name: 'Tahu Goreng Bumbu Balado',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Tahu'],
    time: '20 Menit',
    desc: 'Tahu putih goreng diselimuti sambal balado merah manis gurih pedas yang membangkitkan selera.',
    ingredients: [
      '5 buah tahu putih (potong dadu sedang)',
      '5 buah cabai merah keriting (haluskan)',
      '3 buah cabai rawit merah (haluskan, opsional)',
      '4 siung bawang merah (haluskan)',
      '2 siung bawang putih (haluskan)',
      '1 buah tomat kecil (haluskan)',
      '1 sdt gula pasir & 1/2 sdt garam',
      'Secukupnya kaldu bubuk & minyak goreng'
    ],
    steps: [
      'Goreng tahu putih sampai berkulit kekuningan. Angkat, tiriskan.',
      'Panaskan sedikit minyak, tumis bumbu halus (cabai, duo bawang, tomat) dengan api sedang-kecil hingga matang dan harum.',
      'Tambahkan garam, gula, dan kaldu bubuk. Aduk rata, koreksi rasa.',
      'Masukkan tahu goreng, aduk cepat hingga seluruh bumbu balado merata menyelimuti tahu.',
      'Angkat dan sajikan.'
    ],
    fridgeFreeTips: 'Tahu sisa direndam dalam mangkuk air dingin yang diganti setiap pagi dan sore agar tidak menjadi asam. Bumbu cabai, tomat, dan bawang awet 3-5 hari di suhu ruang sejuk.'
  },
  {
    id: 9,
    name: 'Telur Ceplok Bumbu Kecap Pedas',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2 Porsi',
    tags: ['Telur'],
    time: '10 Menit',
    desc: 'Telur ceplok mata sapi sederhana yang dimasak dengan kuah kecap manis gurih bertabur irisan cabai rawit.',
    ingredients: [
      '2 butir telur ayam',
      '2 siung bawang merah (iris tipis)',
      '1 siung bawang putih (iris tipis)',
      '3 buah cabai rawit pedas (iris serong)',
      '3 sdm kecap manis',
      '1/2 sdt saus tiram',
      '50 ml air hangat',
      'Secukupnya garam, lada bubuk, minyak goreng'
    ],
    steps: [
      'Goreng telur ceplok satu per satu hingga matang. Tiriskan.',
      'Panaskan sedikit minyak, tumis bawang putih, bawang merah, dan cabai rawit hingga harum.',
      'Masukkan air hangat, kecap manis, saus tiram, garam, dan lada bubuk. Aduk rata hingga kuah mendidih.',
      'Masukkan telur ceplok. Balik sekali agar kecap meresap ke telur.',
      'Masak hingga kuah kecap sedikit mengental menyusut, angkat, lalu sajikan.'
    ],
    fridgeFreeTips: 'Telur ayam awet disimpan di suhu ruang ber-AC atau sirkulasi udara baik hingga 14 hari. Kecap manis tahan berbulan-bulan tanpa disimpan di kulkas.'
  },
  {
    id: 10,
    name: 'Tumis Kacang Panjang Tempe',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Tempe', 'Sayur'],
    time: '15 Menit',
    desc: 'Tumis sayur kacang panjang renyah berpadu tempe gurih dengan bumbu iris serbaguna.',
    ingredients: [
      '1 ikat kecil kacang panjang (potong ukuran 3 cm)',
      '1/2 papan tempe (potong korek api tebal)',
      '3 siung bawang merah (iris tipis)',
      '2 siung bawang putih (iris tipis)',
      '2 buah cabai merah (iris serong)',
      '1 sdm kecap manis & 1 sdm saus tiram',
      'Secukupnya garam, gula pasir, air (sekitar 50 ml)',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Goreng tempe setengah kering agar tidak terlalu keras saat ditumis, tiriskan.',
      'Tumis bawang merah, bawang putih, dan cabai merah hingga wangi harum.',
      'Masukkan potongan kacang panjang, aduk merata. Tuangkan sedikit air agar kacang layu.',
      'Masukkan tempe goreng, kecap manis, saus tiram, garam, dan gula pasir. Aduk rata.',
      'Masak 3-4 menit sampai kacang matang tapi masih renyah garing. Angkat.'
    ],
    fridgeFreeTips: 'Kacang panjang mentah tahan disimpan di suhu ruang kering teduh selama 2-3 hari. Tempe mentah tahan di suhu ruang sejuk selama 1-2 hari.'
  },
  {
    id: 11,
    name: 'Tahu Bejek Telur Daun Bawang',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Telur', 'Tahu'],
    time: '12 Menit',
    desc: 'Tahu hancur yang ditumis cepat bersama telur kocok dan irisan daun bawang. Praktis dan lezat!',
    ingredients: [
      '3 buah tahu putih sedang',
      '1 butir telur ayam',
      '1 batang daun bawang (iris tipis)',
      '2 siung bawang putih (cincang halus)',
      '2 siung bawang merah (iris tipis)',
      '1/2 sdt garam & 1/2 sdt kaldu bubuk',
      '1/4 sdt merica bubuk',
      '1 sdm minyak goreng'
    ],
    steps: [
      'Hancurkan tahu putih menggunakan garpu dalam mangkuk hingga berbutir kasar (jangan terlalu halus).',
      'Kocok telur bersama sedikit garam and merica bubuk.',
      'Panaskan minyak, tumis bawang putih dan bawang merah sampai harum kecokelatan.',
      'Masukkan tahu bejek. Aduk sampai kandungan air tahu menyusut.',
      'Tuangkan kocokan telur secara merata di atas tahu, masukkan daun bawang, lalu aduk orak-arik hingga telur matang menyatu dengan tahu. Sajikan.'
    ],
    fridgeFreeTips: 'Tahu putih tahan tanpa kulkas dengan direndam air matang dingin yang rutin diganti airnya. Daun bawang awet dibungkus akarnya dengan tisu basah.'
  },
  {
    id: 12,
    name: 'Sambal Tempe Goang Pedas',
    cost: 'Rp 5.000 - Rp 6.000',
    servings: '1-2 Porsi',
    tags: ['Tempe'],
    time: '10 Menit',
    desc: 'Tempe goreng gurih dipenyet kasar di atas sambal mentah bawang putih kencur yang super pedas mantap.',
    ingredients: [
      '1/2 papan tempe (potong tebal)',
      '1 siung bawang putih (cincang) & 1/2 sdt ketumbar (dilarutkan air garam)',
      '1 siung bawang putih mentah (untuk sambal)',
      '10 buah cabai rawit (sesuai selera)',
      '1 ruas kencur (sekitar 1 cm, opsional)',
      '1/2 sdt garam & 1/2 sdt gula pasir',
      '2 sdm minyak goreng panas bekas goreng tempe'
    ],
    steps: [
      'Rendam tempe di air garam ketumbar bawang putih. Goreng tempe hingga matang kecokelatan kering, tiriskan.',
      'Untuk sambal: Ulek cabai rawit, bawang putih mentah, kencur, garam, dan gula di atas cobek hingga setengah halus.',
      'Siram sambal dengan minyak goreng panas mendidih bekas tempe tadi. Aduk rata.',
      'Letakkan tempe goreng hangat di atas sambal goang, lalu bejek/penyet kasar hingga tempe menyatu dengan sambal. Sajikan.'
    ],
    fridgeFreeTips: 'Bumbu sambal mentah (cabai, bawang, kencur) sangat awet disimpan kering di suhu ruang kamar kos bulanan. Tempe goreng kering tahan disimpan seharian.'
  },
  {
    id: 13,
    name: 'Tumis Kol Orak-Arik Telur',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2 Porsi',
    tags: ['Telur', 'Sayur'],
    time: '12 Menit',
    desc: 'Kol iris renyah ditumis gurih manis bersama telur orak-arik. Murah, cepat matang, seratnya tinggi.',
    ingredients: [
      '1/4 buah kol ukuran sedang (iris kasar memanjang)',
      '1 butir telur ayam',
      '2 siung bawang putih (cincang halus)',
      '3 siung bawang merah (iris tipis)',
      '3 buah cabai rawit merah (iris serong)',
      '1 sdm saus tiram',
      '1 sdt kecap asin',
      'Secukupnya garam, gula, merica bubuk, minyak goreng'
    ],
    steps: [
      'Goreng telur kocok, orak-arik hingga matang bergumpal kasar, sisihkan di pinggir wajan.',
      'Tumis bawang putih, bawang merah, dan cabai rawit dengan sedikit minyak hingga wangi harum.',
      'Masukkan irisan kol, lalu aduk kol bersama telur orak-arik.',
      'Tambahkan saus tiram, kecap asin, garam, gula, dan merica. Aduk cepat di atas api besar selama 2-3 menit hingga kol layu tapi renyah. Angkat.'
    ],
    fridgeFreeTips: 'Kol bulat utuh sangat awet tanpa kulkas berminggu-minggu selama daun luarnya dibiarkan utuh. Kupas daun seperlunya saja saat akan dimasak.'
  },
  {
    id: 14,
    name: 'Gulai Tahu Tempe Praktis',
    cost: 'Rp 8.000 - Rp 10.000',
    servings: '2-3 Porsi',
    tags: ['Tahu', 'Tempe'],
    time: '25 Menit',
    desc: 'Gulai tahu tempe berkuah kuning gurih menggunakan bumbu instan dan krimer bubuk pengganti santan.',
    ingredients: [
      '1/2 papan tempe (potong segitiga sedang)',
      '4 buah tahu putih (potong segitiga sedang)',
      '1 bungkus bumbu gulai bubuk instan (misal Desaku)',
      '2 sdm krimer bubuk (sebagai pengganti santan yang awet di kos)',
      '1 batang serai (memarkan) & 2 lembar daun jeruk',
      '400 ml air',
      'Secukupnya garam dan gula'
    ],
    steps: [
      'Goreng tahu dan tempe hingga berkulit tipis kekuningan agar tidak mudah hancur saat digulai.',
      'Larutkan bumbu gulai bubuk instan dengan 50 ml air.',
      'Tumis larutan bumbu gulai, serai, dan daun jeruk dengan sedikit minyak hingga wangi matang meletup.',
      'Tuangkan sisa air (350 ml) ke wajan, biarkan mendidih.',
      'Masukkan tahu dan tempe goreng, lalu masukkan krimer bubuk perlahan sambil diaduk rata hingga kuah mengental gurih.',
      'Tambahkan garam dan gula, masak dengan api kecil selama 10 menit agar bumbu meresap. Angkat.'
    ],
    fridgeFreeTips: 'Krimer bubuk kemasan dan bumbu gulai instan kering sangat awet ditaruh di rak kamar kos. Tahu tempe digoreng dulu agar tahan seharian tanpa asam.'
  },
  {
    id: 15,
    name: 'Perkedel Tahu Kupas Telur',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2 Porsi',
    tags: ['Telur', 'Tahu'],
    time: '15 Menit',
    desc: 'Tahu putih gurih halus dibumbui bawang daun, dibalut telur kocok lalu digoreng garing kuning emas.',
    ingredients: [
      '4 buah tahu putih sedang',
      '1 butir telur ayam (untuk celupan)',
      '1 batang daun bawang (iris halus)',
      '2 sdm tepung terigu',
      '2 siung bawang putih & 2 siung bawang merah (haluskan)',
      '1/2 sdt garam & 1/2 sdt kaldu bubuk',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Hancurkan tahu putih hingga halus dalam wadah. Peras airnya sedikit jika terlalu basah.',
      'Campurkan tahu dengan bawang putih, bawang merah, tepung terigu, daun bawang, garam, dan kaldu bubuk. Aduk rata.',
      'Bentuk adonan tahu menjadi bulatan pipih.',
      'Kocok telur terpisah dengan sejumput garam.',
      'Celupkan adonan tahu ke kocokan telur, goreng dalam minyak panas api sedang hingga matang kuning kecokelatan. Tiriskan.'
    ],
    fridgeFreeTips: 'Tahu putih sisa diawetkan di wadah berisi air dingin bersih di suhu kos. Telur mentah aman disimpan kering di udara terbuka.'
  },
  {
    id: 16,
    name: 'Terong Goreng Sambal Terasi',
    cost: 'Rp 5.000 - Rp 7.000',
    servings: '2 Porsi',
    tags: ['Sayur'],
    time: '15 Menit',
    desc: 'Terong ungu digoreng layu disiram sambal terasi matang manis pedas harum terasi bakar.',
    ingredients: [
      '2 buah terong ungu sedang (potong dadu atau belah dua memanjang)',
      '5 buah cabai merah keriting & 5 buah cabai rawit pedas',
      '3 siung bawang merah & 1 siung bawang putih',
      '1 sachet kecil terasi (bakar atau goreng dahulu)',
      '1 buah tomat sedang',
      '1 sdt gula merah sisir & 1/2 sdt garam',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Goreng potongan terong dalam minyak panas sampai layu empuk dan kecokelatan. Angkat, tata di piring.',
      'Goreng cabai merah, cabai rawit, bawang putih, bawang merah, dan tomat hingga matang. Angkat.',
      'Ulek bahan sambal goreng bersama terasi bakar, gula merah, dan garam hingga halus.',
      'Tumis sambal dengan sisa minyak panas selama 1-2 menit hingga wangi matang optimal.',
      'Siram sambal terasi hangat di atas terong goreng. Siap disajikan.'
    ],
    fridgeFreeTips: 'Terong ungu mentah bertekstur tebal and sangat awet disimpan di suhu ruang terbuka selama 4-6 hari tanpa membusuk. Bumbu sambal kering disimpan terbuka.'
  },
  {
    id: 17,
    name: 'Kering Tempe Manis Awet',
    cost: 'Rp 7.000 - Rp 9.000',
    servings: '3-4 Porsi',
    tags: ['Tempe'],
    time: '20 Menit',
    desc: 'Tempe korek api garing diselimuti bumbu karamel pedas manis kecap. Sangat awet disimpan berhari-hari.',
    ingredients: [
      '1 papan tempe besar (potong korek api tipis)',
      '3 siung bawang merah & 2 siung bawang putih (iris tipis)',
      '3 buah cabai merah keriting (iris serong tipis)',
      '2 lembar daun salam & 1 ruas lengkuas (memarkan)',
      '4 sdm kecap manis & 1 sdt gula merah',
      '1 sdm air asam jawa (opsional)',
      '1/2 sdt garam & 2 sdm air',
      'Minyak goreng secukupnya'
    ],
    steps: [
      'Goreng tempe korek api dalam minyak panas banyak hingga benar-benar kering garing merata, tiriskan sampai dingin.',
      'Tumis bawang merah, bawang putih, cabai merah, daun salam, dan lengkuas sampai wangi layu.',
      'Masukkan kecap manis, air asam jawa, gula merah, garam, dan air. Aduk terus hingga berbusa kental berkaramel.',
      'Matikan api kompor. Masukkan tempe goreng kering, aduk cepat hingga terbalur rata bumbu.',
      'Dinginkan kering tempe sebelum dimasukkan wadah toples rapat.'
    ],
    fridgeFreeTips: 'Kering tempe minim air adalah menu andalan kos paling awet. Tahan disimpan di toples rapat kering suhu ruang selama 1-2 minggu.'
  },
  {
    id: 18,
    name: 'Sayur Bening Oyong Telur Berserabut',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Telur', 'Sayur'],
    time: '12 Menit',
    desc: 'Sup bening sayur oyong (gambas) segar dipadu kocokan telur berserabut gurih yang memanjakan lidah.',
    ingredients: [
      '1 buah oyong / gambas (kupas kulit geriginya, potong bulat)',
      '1 butir telur ayam (kocok lepas)',
      '2 siung bawang putih & 2 siung bawang merah (iris tipis)',
      '1/2 sdt garam, 1/2 sdt gula pasir, 1/4 sdt merica bubuk',
      '400 ml air'
    ],
    steps: [
      'Didihkan air di panci, rebus irisan bawang putih dan bawang merah sampai wangi.',
      'Masukkan potongan oyong. Rebus 2-3 menit hingga oyong empuk.',
      'Tambahkan garam, gula pasir, dan merica bubuk. Aduk rata.',
      'Tuangkan telur kocok perlahan ke panci mendidih sambil diaduk memutar cepat agar terbentuk serabut telur.',
      'Biarkan mendidih kembali 1 menit agar telur matang, angkat, lalu hidangkan.'
    ],
    fridgeFreeTips: 'Oyong mentah berkulit keras and awet disimpan kering di suhu ruang kamar kos selama 3 hari. Telur ayam awet 2 minggu.'
  },
  {
    id: 19,
    name: 'Tahu Kecap Wangi Kemangi',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Tahu', 'Sayur'],
    time: '15 Menit',
    desc: 'Tahu putih dimasak bumbu kecap manis pekat disempurnakan taburan daun kemangi segar wangi aromatik.',
    ingredients: [
      '5 buah tahu putih kecil (belah dua, goreng setengah matang)',
      '1 ikat daun kemangi (petik daunnya)',
      '3 siung bawang merah & 2 siung bawang putih (iris tipis)',
      '3 buah cabai merah keriting (iris serong)',
      '3 sdm kecap manis & 50 ml air',
      'Secukupnya garam, gula pasir, kaldu bubuk, minyak goreng'
    ],
    steps: [
      'Tumis bawang merah, bawang putih, dan cabai merah keriting sampai harum layu.',
      'Masukkan tahu goreng setengah matang. Tambahkan air, kecap manis, garam, gula, dan kaldu bubuk. Aduk rata pelan.',
      'Biarkan kuah mendidih menyusut meresap ke tahu.',
      'Masukkan daun kemangi segar, aduk rata cepat 1 menit hingga daun kemangi layu mengeluarkan aromanya. Matikan api kompor, sajikan.'
    ],
    fridgeFreeTips: 'Kemangi awet dengan merendam ujung tangkainya di gelas berisi sedikit air layaknya vas bunga. Tahu direndam air dingin bersih yang selalu diganti.'
  },
  {
    id: 20,
    name: 'Tumis Tempe Cabe Hijau Besar',
    cost: 'Rp 6.000 - Rp 8.000',
    servings: '2 Porsi',
    tags: ['Tempe'],
    time: '15 Menit',
    desc: 'Dadu tempe gurih ditumis garing bersama irisan cabai hijau besar yang tidak terlalu pedas dan kecap manis.',
    ingredients: [
      '1/2 papan tempe (potong dadu kecil)',
      '3 buah cabai hijau besar (iris serong)',
      '3 siung bawang merah & 2 siung bawang putih (iris tipis)',
      '2 sdm kecap manis & 1 sdm saus tiram',
      'Secukupnya garam, gula pasir, air (50 ml), minyak goreng'
    ],
    steps: [
      'Goreng dadu tempe hingga kekuningan setengah garing, tiriskan.',
      'Tumis bawang merah, bawang putih, dan irisan cabai hijau besar sampai harum layu.',
      'Masukkan tempe goreng, tuangkan air, masukkan kecap manis, saus tiram, garam, dan gula. Aduk merata.',
      'Masak sampai air menyusut habis mengering meresap ke dalam tempe. Angkat.'
    ],
    fridgeFreeTips: 'Cabai hijau besar berkulit tebal and awet disimpan di suhu ruang terbuka kering hingga 5 hari. Tempe mentah tahan di suhu ruang sejuk selama 1-2 hari.'
  }
];

export default function FoodRecommendations() {
  const [activeTab, setActiveTab] = useState('masak'); // Default tab set to 'masak' as requested by user
  const [activeCategory, setActiveCategory] = useState('Terdekat');
  const [selectedFood, setSelectedFood] = useState(null);

  // States for Cook Yourself / Recipe Book
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [recipeFilter, setRecipeFilter] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

  // Read current theme for styling
  const currentTheme = localStorage.getItem('ab_theme') || 'dark';

  // Solid background colors for modals (ensuring high readability in light mode)
  const modalBg = currentTheme === 'light' 
    ? '#ffffff' 
    : currentTheme === 'high-contrast' 
      ? '#000000' 
      : '#1e293b'; // Solid dark slate-800 for dark mode
      
  const modalBorder = currentTheme === 'high-contrast'
    ? '2px solid #ffffff'
    : '1px solid var(--surface-border)';

  // Refrigerator-Free Info Block colors for maximum readability
  const infoBoxBg = currentTheme === 'light' 
    ? '#e6f4ea' // Solid light green for light mode
    : currentTheme === 'high-contrast' 
      ? '#000000' 
      : 'rgba(16, 185, 129, 0.08)';
      
  const infoBoxBorder = currentTheme === 'light'
    ? '1px solid #137333'
    : currentTheme === 'high-contrast'
      ? '2px solid #ffff00'
      : '1px solid rgba(16, 185, 129, 0.2)';
      
  const infoBoxTextColor = currentTheme === 'light'
    ? '#137333' // Dark green text for high readability
    : currentTheme === 'high-contrast'
      ? '#ffff00'
      : 'var(--text-primary)';
      
  const infoBoxTitleColor = currentTheme === 'light'
    ? '#0f5132'
    : currentTheme === 'high-contrast'
      ? '#ffffff'
      : 'var(--success)';

  // Gojek-style categories for buying food
  const categories = [
    { id: 'Terdekat', name: 'Terdekat', icon: <MapPin size={24} />, color: '#3b82f6' },
    { id: 'Terlaris', name: 'Terlaris', icon: <Flame size={24} />, color: '#ef4444' },
    { id: 'Aneka Nasi', name: 'Aneka Nasi', icon: <Utensils size={24} />, color: '#f59e0b' },
    { id: 'Camilan', name: 'Camilan', icon: <ShoppingBag size={24} />, color: '#8b5cf6' },
    { id: 'Minuman', name: 'Minuman', icon: <Coffee size={24} />, color: '#06b6d4' },
    { id: 'Sehat', name: 'Menu Sehat', icon: <Leaf size={24} />, color: '#22c55e' },
    { id: 'Halal', name: 'Menu Halal', icon: <BadgeCheck size={24} />, color: '#14b8a6' },
    { id: 'Cepat Saji', name: 'Cepat Saji', icon: <Pizza size={24} />, color: '#f97316' },
  ];

  const recommendations = [
    {
      id: 1,
      name: 'Warung Makan Budi (Ayam Guling)',
      price: 'Rp 15.000',
      location: 'Jl. Surapati',
      rating: '4.8',
      category: ['Terdekat', 'Aneka Nasi', 'Terlaris'],
      color: 'var(--success)',
      mapQuery: 'Warung Makan Budi Singaraja'
    },
    {
      id: 2,
      name: 'Nasi Jongor Pak Terang',
      price: 'Rp 10.000',
      location: 'Area Kampus Bawah',
      rating: '4.9',
      category: ['Terlaris', 'Aneka Nasi', 'Cepat Saji'],
      color: 'var(--primary)',
      mapQuery: 'Nasi Jongor Singaraja'
    },
    {
      id: 3,
      name: 'Danke Cafe',
      price: 'Rp 18.000',
      location: 'Jl. Udayana',
      rating: '4.7',
      category: ['Minuman', 'Terdekat'],
      color: 'var(--warning)',
      mapQuery: 'Danke Cafe Singaraja'
    },
    {
      id: 4,
      name: 'Gelato Corner',
      price: 'Rp 15.000',
      location: 'Jl. Udayana No.11A',
      rating: '4.6',
      category: ['Camilan', 'Terdekat'],
      color: 'var(--primary)',
      mapQuery: 'Gelato Corner Singaraja'
    },
    {
      id: 5,
      name: 'Kedai Radja Ketjil',
      price: 'Rp 20.000',
      location: 'Jl. Lely No. 10',
      rating: '4.8',
      category: ['Camilan', 'Minuman', 'Terlaris'],
      color: 'var(--success)',
      mapQuery: 'Kedai Radja Ketjil Singaraja'
    },
    {
      id: 6,
      name: 'Kedai 82',
      price: 'Rp 16.000',
      location: 'Jl. Gajah Mada No. 1',
      rating: '4.5',
      category: ['Cepat Saji', 'Aneka Nasi'],
      color: 'var(--danger)',
      mapQuery: 'Kedai 82 Singaraja'
    },
    {
      id: 7,
      name: 'Warung Made Anggrek',
      price: 'Rp 20.000',
      location: 'Jl. Anggrek No. 36',
      rating: '4.9',
      category: ['Aneka Nasi', 'Terlaris'],
      color: 'var(--danger)',
      mapQuery: 'Warung Made Anggrek Singaraja'
    },
    {
      id: 8,
      name: 'Ayam Geprek Nelongso',
      price: 'Rp 15.000',
      location: 'Dekat Undiksha',
      rating: '4.8',
      category: ['Aneka Nasi', 'Cepat Saji', 'Terdekat', 'Halal'],
      color: 'var(--warning)',
      mapQuery: 'Ayam Geprek Nelongso Singaraja'
    },
    {
      id: 9,
      name: 'Salad Sayur Fresh',
      price: 'Rp 20.000',
      location: 'Jl. Ahmad Yani',
      rating: '4.8',
      category: ['Sehat', 'Halal'],
      color: 'var(--success)',
      mapQuery: 'Salad Sayur Singaraja'
    },
    {
      id: 10,
      name: 'Gado-Gado Bu Ning',
      price: 'Rp 12.000',
      location: 'Kaliuntu',
      rating: '4.7',
      category: ['Sehat', 'Terdekat', 'Halal'],
      color: 'var(--success)',
      mapQuery: 'Gado Gado Kaliuntu Singaraja'
    },
    {
      id: 11,
      name: 'Mie Gacoan Singaraja',
      price: 'Rp 15.000',
      location: 'Jl. Udayana',
      rating: '4.9',
      category: ['Cepat Saji', 'Terlaris', 'Halal'],
      color: 'var(--danger)',
      mapQuery: 'Mie Gacoan Singaraja'
    },
    {
      id: 12,
      name: 'Warung SS (Spesial Sambal)',
      price: 'Rp 18.000',
      location: 'Jl. Udayana',
      rating: '4.8',
      category: ['Aneka Nasi', 'Terlaris', 'Halal'],
      color: 'var(--danger)',
      mapQuery: 'Warung SS Singaraja'
    },
    {
      id: 13,
      name: 'Mixue Singaraja',
      price: 'Rp 16.000',
      location: 'Dekat Kampus',
      rating: '4.9',
      category: ['Minuman', 'Camilan', 'Terlaris', 'Halal'],
      color: 'var(--primary)',
      mapQuery: 'Mixue Singaraja'
    },
    {
      id: 14,
      name: 'Warung Muslim Banyuwangi',
      price: 'Rp 14.000',
      location: 'Jl. Ahmad Yani',
      rating: '4.7',
      category: ['Aneka Nasi', 'Terdekat', 'Halal'],
      color: 'var(--success)',
      mapQuery: 'Warung Muslim Banyuwangi Singaraja'
    },
    {
      id: 15,
      name: 'Sate Madura Cak Udin',
      price: 'Rp 15.000',
      location: 'Jl. Pramuka',
      rating: '4.6',
      category: ['Camilan', 'Cepat Saji', 'Halal'],
      color: 'var(--warning)',
      mapQuery: 'Sate Madura Singaraja'
    },
    {
      id: 16,
      name: 'Kopi Janji Jiwa',
      price: 'Rp 20.000',
      location: 'Jl. Dewi Sartika',
      rating: '4.8',
      category: ['Minuman', 'Terdekat', 'Halal'],
      color: 'var(--primary)',
      mapQuery: 'Janji Jiwa Singaraja'
    },
    {
      id: 17,
      name: 'Martabak Sultan',
      price: 'Rp 25.000',
      location: 'Kawasan Perkotaan',
      rating: '4.7',
      category: ['Camilan', 'Halal'],
      color: 'var(--warning)',
      mapQuery: 'Martabak Singaraja'
    },
    {
      id: 18,
      name: 'Soto Ayam Lamongan',
      price: 'Rp 15.000',
      location: 'Jl. Gajah Mada',
      rating: '4.8',
      category: ['Aneka Nasi', 'Terdekat', 'Halal'],
      color: 'var(--success)',
      mapQuery: 'Soto Ayam Singaraja'
    },
    {
      id: 19,
      name: 'Dapur Rizkiyah (Nasi Campur)',
      price: 'Rp 10.000',
      location: 'Senggol Jl. Udayana (Sebelah Kampus)',
      rating: '4.7',
      category: ['Aneka Nasi', 'Terdekat', 'Halal'],
      color: 'var(--success)',
      mapQuery: 'Dapur Rizkiyah Singaraja'
    },
    {
      id: 20,
      name: 'Bakmi Ayam Gembira',
      price: 'Rp 15.000',
      location: 'Jl. Udayana',
      rating: '4.8',
      category: ['Cepat Saji', 'Terdekat', 'Halal'],
      color: 'var(--warning)',
      mapQuery: 'Bakmi Ayam Gembira Singaraja'
    },
    {
      id: 21,
      name: 'Warung Tomat Pizza & Pasta',
      price: 'Rp 25.000',
      location: 'Jl. Udayana No.8 (Depan GOR)',
      rating: '4.9',
      category: ['Cepat Saji', 'Terdekat'],
      color: 'var(--danger)',
      mapQuery: 'Warung Tomat Singaraja'
    },
    {
      id: 22,
      name: 'Warung Kayana',
      price: 'Rp 12.000',
      location: 'Jl. Udayana (Depan Kantor Pajak)',
      rating: '4.6',
      category: ['Aneka Nasi', 'Terdekat', 'Halal'],
      color: 'var(--primary)',
      mapQuery: 'Warung Kayana Singaraja'
    },
    {
      id: 23,
      name: 'Jus Buah Segar Udayana',
      price: 'Rp 10.000',
      location: 'Jl. Udayana',
      rating: '4.9',
      category: ['Sehat', 'Minuman', 'Halal', 'Terdekat'],
      color: 'var(--primary)',
      mapQuery: 'Jus Buah Segar Singaraja'
    },
    {
      id: 24,
      name: 'Bubur Kacang Hijau Madura',
      price: 'Rp 8.000',
      location: 'Jl. Dewi Sartika',
      rating: '4.7',
      category: ['Sehat', 'Camilan', 'Halal'],
      color: 'var(--warning)',
      mapQuery: 'Bubur Kacang Hijau Singaraja'
    },
    {
      id: 25,
      name: 'Pecel Lele Madiun',
      price: 'Rp 14.000',
      location: 'Jl. Ahmad Yani',
      rating: '4.8',
      category: ['Aneka Nasi', 'Halal'],
      color: 'var(--danger)',
      mapQuery: 'Pecel Lele Singaraja'
    },
    {
      id: 26,
      name: 'Nasi Padang Uda Minang',
      price: 'Rp 16.000',
      location: 'Dekat Undiksha',
      rating: '4.9',
      category: ['Aneka Nasi', 'Halal', 'Terlaris'],
      color: 'var(--success)',
      mapQuery: 'Nasi Padang Singaraja'
    }
  ];

  // Filtering for Buy Food
  const filteredRecommendations = recommendations.filter(item => item.category.includes(activeCategory));

  // Filtering for Recipes
  const filteredRecipes = recipes.filter(recipe => {
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch = recipe.name.toLowerCase().includes(query) ||
                          recipe.desc.toLowerCase().includes(query) ||
                          recipe.tags.some(tag => tag.toLowerCase().includes(query)) ||
                          recipe.ingredients.some(ing => ing.toLowerCase().includes(query));
                          
    if (recipeFilter === 'Semua') return matchesSearch;
    
    // Ingredient matching
    const matchesFilter = recipe.tags.some(tag => {
      // Map filter word 'Sayur' to check for tags starting with 'Sayur'
      if (recipeFilter === 'Sayur') return tag.toLowerCase().includes('sayur');
      return tag.toLowerCase() === recipeFilter.toLowerCase();
    });
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="glass-panel animate-fade-in" style={{ marginTop: '24px', padding: '20px' }}>
      
      {/* Header Panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {activeTab === 'masak' ? (
            <ChefHat size={20} color="var(--success)" />
          ) : (
            <Utensils size={20} color="var(--primary)" />
          )}
          <h2 style={{ fontSize: '1.2rem', margin: 0, fontWeight: '700' }}>
            {activeTab === 'masak' ? 'Resep Hemat Tanpa Kulkas' : 'Rekomendasi Menu'}
          </h2>
        </div>
      </div>

      {/* Tab Switcher */}
      <div style={{
        display: 'flex',
        background: 'var(--panel-track-bg)',
        padding: '4px',
        borderRadius: '12px',
        marginBottom: '20px',
        border: '1px solid var(--surface-border)'
      }}>
        <button
          onClick={() => {
            setActiveTab('masak');
            const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
            if (voiceOn) speakText("Menampilkan buku resep masak sendiri tanpa kulkas.");
          }}
          aria-label="Tab Masak Sendiri, Menampilkan Buku Resep Kos Tanpa Kulkas"
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px',
            borderRadius: '8px',
            background: activeTab === 'masak' ? 'var(--success)' : 'transparent',
            color: activeTab === 'masak' ? 'var(--text-on-success)' : 'var(--text-secondary)',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontSize: '0.85rem'
          }}
        >
          <BookOpen size={16} />
          Masak Sendiri
        </button>
        <button
          onClick={() => {
            setActiveTab('beli');
            const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
            if (voiceOn) speakText("Menampilkan rekomendasi tempat beli makan terdekat.");
          }}
          aria-label="Tab Beli Makanan, Menampilkan Warung Makan Sekitar"
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '10px',
            borderRadius: '8px',
            background: activeTab === 'beli' ? 'var(--primary)' : 'transparent',
            color: activeTab === 'beli' ? 'var(--text-on-primary)' : 'var(--text-secondary)',
            border: 'none',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            fontSize: '0.85rem'
          }}
        >
          <MapPin size={16} />
          Beli Makanan
        </button>
      </div>

      {/* RENDER TAB: MASAK SENDIRI */}
      {activeTab === 'masak' && (
        <div>
          {/* Search and Filters */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--input-bg)',
              borderRadius: '12px',
              padding: '8px 12px',
              border: '1px solid var(--surface-border)'
            }}>
              <Search size={16} color="var(--text-secondary)" style={{ marginRight: '8px' }} />
              <input
                type="text"
                placeholder="Cari bahan (telur, tahu, tempe, kol...)"
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  const query = val.toLowerCase().trim();
                  if (!query) {
                    setRecipeFilter('Semua');
                  } else if (query.includes('tempe')) {
                    setRecipeFilter('Tempe');
                  } else if (query.includes('tahu')) {
                    setRecipeFilter('Tahu');
                  } else if (query.includes('telur') || query.includes('telor')) {
                    setRecipeFilter('Telur');
                  } else if (
                    query.includes('sayur') || 
                    query.includes('kangkung') || 
                    query.includes('bayam') || 
                    query.includes('wortel') || 
                    query.includes('kol') || 
                    query.includes('kubis') || 
                    query.includes('sawi')
                  ) {
                    setRecipeFilter('Sayur');
                  } else {
                    setRecipeFilter('Semua');
                  }
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  width: '100%',
                  outline: 'none'
                }}
              />
              {searchQuery && (
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setRecipeFilter('Semua');
                  }}
                  aria-label="Bersihkan pencarian"
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '2px' }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
            
            {/* Filter Pills */}
            <div style={{
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              paddingBottom: '4px',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none'
            }}>
              {['Semua', 'Telur', 'Tahu', 'Tempe', 'Sayur'].map(pill => (
                <button
                  key={pill}
                  onClick={() => {
                    setRecipeFilter(pill);
                    setSearchQuery('');
                    const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                    if (voiceOn) speakText(`Menyaring resep dengan kategori ${pill}.`);
                  }}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '0.75rem',
                    fontWeight: '600',
                    border: '1px solid',
                    borderColor: recipeFilter === pill ? 'var(--success)' : 'var(--surface-border)',
                    background: recipeFilter === pill ? (localStorage.getItem('ab_theme') === 'high-contrast' ? '#ffffff' : 'rgba(16, 185, 129, 0.15)') : 'var(--panel-item-bg)',
                    color: recipeFilter === pill ? (localStorage.getItem('ab_theme') === 'high-contrast' ? '#000000' : 'var(--success)') : 'var(--text-secondary)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {pill === 'Telur' && '🍳 '}
                  {pill === 'Tahu' && '◽ '}
                  {pill === 'Tempe' && '🪵 '}
                  {pill === 'Sayur' && '🥬 '}
                  {pill === 'Sayur' ? 'Sayuran' : pill}
                </button>
              ))}
            </div>
          </div>

          {/* List Resep */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredRecipes.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Tidak ada resep ditemukan. Silakan masukkan kata kunci pencarian yang lain.
              </div>
            ) : (
              filteredRecipes.map((recipe) => (
                <div 
                  key={recipe.id} 
                  className="animate-fade-in" 
                  role="button"
                  tabIndex="0"
                  aria-label={`Resep ${recipe.name}, Porsi ${recipe.servings}, estimasi biaya ${recipe.cost}, waktu masak ${recipe.time}. Tekan enter atau spasi untuk detail langkah memasak.`}
                  onClick={() => {
                    setSelectedRecipe(recipe);
                    const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                    if (voiceOn) speakText(`Membuka resep ${recipe.name}.`);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedRecipe(recipe);
                      const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                      if (voiceOn) speakText(`Membuka resep ${recipe.name}.`);
                    }
                  }}
                  style={{ 
                    background: 'var(--panel-bg)',
                    padding: '16px', 
                    borderRadius: 'var(--radius-sm)',
                    borderLeft: '4px solid var(--success)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
                  }}
                >
                  <div>
                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 4px 0', fontWeight: '700', color: 'var(--text-primary)' }}>{recipe.name}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{recipe.desc}</p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      background: 'var(--panel-track-bg)', 
                      padding: '3px 8px', 
                      borderRadius: '12px',
                      color: 'var(--text-primary)',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <Coins size={12} /> {recipe.cost}
                    </span>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      background: 'var(--panel-track-bg)', 
                      padding: '3px 8px', 
                      borderRadius: '12px',
                      color: 'var(--text-primary)',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <Clock size={12} /> {recipe.time}
                    </span>
                    <span style={{ 
                      fontSize: '0.7rem', 
                      background: 'rgba(16, 185, 129, 0.1)', 
                      padding: '3px 8px', 
                      borderRadius: '12px',
                      color: 'var(--success)',
                      fontWeight: '600'
                    }}>
                      🌿 Suhu Ruang
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* RENDER TAB: BELI MAKANAN (PRE-EXISTING LOCAL VENDORS) */}
      {activeTab === 'beli' && (
        <div>
          {/* Kategori Gojek Style (Grid/Scrollable) */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '12px 8px', 
            marginBottom: '24px'
          }}>
            {categories.slice(0, 8).map(cat => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                  if (voiceOn) speakText(`Kategori warung ${cat.name} dipilih.`);
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px',
                  cursor: 'pointer',
                  opacity: activeCategory === cat.id ? 1 : 0.6,
                  transform: activeCategory === cat.id ? 'scale(1.05)' : 'scale(1)',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '16px',
                  background: `${cat.color}15`,
                  color: cat.color,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  border: activeCategory === cat.id ? `2px solid ${cat.color}` : '2px solid transparent'
                }}>
                  {cat.icon}
                </div>
                <span style={{ 
                  fontSize: '0.7rem', 
                  fontWeight: activeCategory === cat.id ? '700' : '500',
                  color: 'var(--text-primary)',
                  textAlign: 'center',
                  lineHeight: '1.1'
                }}>
                  {cat.name}
                </span>
              </button>
            ))}
          </div>

          {/* List Makanan */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredRecommendations.map((item) => (
              <div 
                key={item.id} 
                className="animate-fade-in" 
                role="button"
                tabIndex="0"
                aria-label={`Rekomendasi makanan: ${item.name}, Rating ${item.rating}, Lokasi ${item.location}, Harga ${item.price}. Ketuk dua kali untuk detail peta.`}
                onClick={() => {
                  setSelectedFood(item);
                  const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                  if (voiceOn) speakText(`Membuka peta lokasi ${item.name}.`);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedFood(item);
                    const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                    if (voiceOn) speakText(`Membuka peta lokasi ${item.name}.`);
                  }
                }}
                style={{ 
                  background: 'var(--panel-bg)',
                  padding: '16px', 
                  borderRadius: 'var(--radius-sm)',
                  borderLeft: `4px solid ${item.color}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.05rem', margin: '0 0 4px 0', fontWeight: '700', color: 'var(--text-primary)' }}>{item.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#f59e0b', fontWeight: '600' }}>
                        <Star size={12} fill="#f59e0b" /> {item.rating}
                      </span>
                      <span>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <MapPin size={12} /> {item.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                  <span style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal Detail Peta (Buy Food) */}
      {selectedFood && createPortal(
        <div 
          className="animate-fade-in"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedFood(null)}
        >
          <div 
            style={{
              background: modalBg,
              width: '100%',
              maxWidth: '400px',
              borderRadius: '24px',
              border: modalBorder,
              overflow: 'hidden',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Body - Map (At the top) */}
            <div style={{ width: '100%', height: '220px', background: 'var(--panel-track-bg)', position: 'relative' }}>
              <iframe
                title="Google Maps"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                src={`https://maps.google.com/maps?q=${encodeURIComponent(selectedFood.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              ></iframe>
              <button 
                onClick={() => setSelectedFood(null)}
                aria-label="Tutup Detail Peta"
                style={{ 
                  position: 'absolute', 
                  top: '12px', 
                  right: '12px',
                  background: 'var(--panel-bg)', 
                  border: 'none', 
                  cursor: 'pointer', 
                  color: 'var(--text-primary)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Info */}
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--text-primary)', fontWeight: '700', lineHeight: '1.3' }}>
                    {selectedFood.name}
                  </h3>
                  <div style={{ 
                    background: 'var(--panel-track-bg)', 
                    color: 'var(--text-primary)', 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    fontSize: '0.85rem', 
                    fontWeight: '700'
                  }}>
                    {selectedFood.price}
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#f59e0b', fontWeight: '600' }}>
                    <Star size={14} fill="#f59e0b" /> {selectedFood.rating}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> {selectedFood.location}
                  </span>
                </div>
              </div>
              
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedFood.mapQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  background: 'var(--primary)',
                  color: 'var(--text-on-primary)',
                  textDecoration: 'none',
                  padding: '14px',
                  borderRadius: '16px',
                  fontWeight: '600',
                  fontSize: '1rem',
                  marginTop: '8px',
                  transition: 'background 0.2s ease, transform 0.1s ease',
                  boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
              >
                <ExternalLink size={18} />
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Modal Detail Resep (Cook Yourself) */}
      {selectedRecipe && createPortal(
        <div 
          className="animate-fade-in"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.6)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '20px'
          }}
          onClick={() => {
            setSelectedRecipe(null);
            const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
            if (voiceOn) speakText("Menutup resep.");
          }}
        >
          <div 
            style={{
              background: modalBg,
              width: '100%',
              maxWidth: '460px',
              maxHeight: '85vh',
              borderRadius: '24px',
              border: modalBorder,
              overflowY: 'auto',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative'
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ 
              padding: '16px 20px', 
              borderBottom: '1px solid var(--surface-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'sticky',
              top: 0,
              background: modalBg,
              zIndex: 10
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ChefHat size={20} color="var(--success)" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)', fontWeight: '700' }}>
                  Panduan Masak Sederhana
                </h3>
              </div>
              <button 
                onClick={() => {
                  setSelectedRecipe(null);
                  const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                  if (voiceOn) speakText("Menutup resep.");
                }}
                aria-label="Tutup Detail Resep"
                style={{ 
                  background: 'var(--panel-track-bg)', 
                  border: 'none', 
                  cursor: 'pointer', 
                  color: 'var(--text-primary)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <h2 style={{ margin: '0 0 6px 0', fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-primary)' }}>
                  {selectedRecipe.name}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                  {selectedRecipe.desc}
                </p>
              </div>

              {/* Quick Info Grid */}
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '8px',
                background: 'var(--panel-track-bg)',
                padding: '12px',
                borderRadius: '12px',
                textAlign: 'center'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Estimasi Biaya</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--success)', marginTop: '2px' }}>{selectedRecipe.cost.split(' ')[1] || 'Hemat'}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Waktu Masak</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>{selectedRecipe.time}</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Porsi</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)', marginTop: '2px' }}>{selectedRecipe.servings}</div>
                </div>
              </div>

              {/* Refrigerator-Free Info Block */}
              <div style={{ 
                background: infoBoxBg,
                border: infoBoxBorder,
                borderRadius: '16px',
                padding: '14px',
                display: 'flex',
                gap: '10px'
              }}>
                <div style={{ color: infoBoxTitleColor, marginTop: '2px' }}>
                  <Info size={18} />
                </div>
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: infoBoxTitleColor, margin: '0 0 4px 0' }}>
                    Tips Tanpa Kulkas
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: infoBoxTextColor, lineHeight: '1.45' }}>
                    {selectedRecipe.fridgeFreeTips}
                  </p>
                </div>
              </div>

              {/* Ingredients Section */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '4px', height: '14px', background: 'var(--success)', borderRadius: '2px' }}></span>
                  Bahan-Bahan:
                </h4>
                <ul style={{ 
                  margin: 0,
                  paddingLeft: '20px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '6px', 
                  fontSize: '0.85rem', 
                  color: 'var(--text-primary)', 
                  lineHeight: '1.4' 
                }}>
                  {selectedRecipe.ingredients.map((ing, index) => (
                    <li key={index}>{ing}</li>
                  ))}
                </ul>
              </div>

              {/* Steps Section */}
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ width: '4px', height: '14px', background: 'var(--success)', borderRadius: '2px' }}></span>
                  Langkah Memasak:
                </h4>
                <ol style={{ 
                  margin: 0,
                  paddingLeft: '20px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '12px', 
                  fontSize: '0.85rem', 
                  color: 'var(--text-primary)', 
                  lineHeight: '1.45' 
                }}>
                  {selectedRecipe.steps.map((step, index) => (
                    <li key={index} style={{ paddingLeft: '4px' }}>
                      <span style={{ fontWeight: '500' }}>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div style={{ padding: '0 20px 20px 20px' }}>
              <button 
                onClick={() => {
                  setSelectedRecipe(null);
                  const voiceOn = localStorage.getItem('ab_voice_narrator') === 'true';
                  if (voiceOn) speakText("Kembali ke daftar resep.");
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'var(--success)',
                  color: 'var(--text-on-success)',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '12px',
                  fontWeight: '600',
                  fontSize: '0.95rem',
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, transform 0.1s ease',
                  boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.99)'}
                onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
              >
                Selesai & Tutup
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

    </div>
  );
}
