import { DiagnosticQuestion, AssessmentQuestion, SlideItem } from '../types';

export const SLIDES_LIST: SlideItem[] = [
  {
    id: 'cover',
    title: 'Petualangan Bilangan Cacah',
    subtitle: 'Sampai 100.000 · Matematika Fase C Kelas 5 SD',
    badge: 'Beranda',
    iconName: 'Compass',
  },
  {
    id: 'apersepsi',
    title: 'Pojok Detektif Angka',
    subtitle: 'Misteri Stadion & Satwa Langka',
    badge: 'Apersepsi',
    iconName: 'Search',
  },
  {
    id: 'asesmen-awal',
    title: 'Diagnostik Pemahaman Awal',
    subtitle: 'Uji Kesiapan & Cari Tahu Alasan Jawaban',
    badge: 'Asesmen Awal',
    iconName: 'HelpCircle',
  },
  {
    id: 'tujuan',
    title: 'Peta Misi Pembelajaran',
    subtitle: 'Alur Capaian Pembelajaran Fase C',
    badge: 'Tujuan',
    iconName: 'Target',
  },
  {
    id: 'materi',
    title: 'Ruang Materi Pokok',
    subtitle: 'Membaca, Menulis, Membandingkan & Mengurutkan',
    badge: 'Materi Inti',
    iconName: 'BookOpen',
  },
  {
    id: 'simulasi',
    title: 'Laboratorium & Simulator',
    subtitle: 'Kantong Nilai Tempat, Neraca & Kereta Bilangan',
    badge: 'Simulasi',
    iconName: 'Cpu',
  },
  {
    id: 'zep-quiz',
    title: 'Misi Virtual ZEP Quiz',
    subtitle: 'Jelajahi Metaverse Kuis Interaktif Seru',
    badge: 'ZEP Quiz',
    iconName: 'Gamepad2',
  },
  {
    id: 'asesmen-akhir',
    title: 'Tantangan Asesmen Akhir',
    subtitle: 'Uji Kompetensi & Pembahasan Tuntas',
    badge: 'Evaluasi',
    iconName: 'Award',
  },
  {
    id: 'refleksi',
    title: 'Refleksi, Rangkuman & Sertifikat',
    subtitle: 'Ungkapkan Perasaanmu & Unduh Sertifikat Juara',
    badge: 'Refleksi Diri',
    iconName: 'HeartHandshake',
  },
];

export const APERSEPSI_CASES = [
  {
    id: 'stadion',
    title: 'Misteri Tiket Lautan Penonton di Stadion Utama',
    imageType: 'stadium',
    number: '78.542',
    story:
      'Bayangkan kamu sedang menonton pertandingan Timnas Garuda di Stadion Gelora Bung Karno. Layar raksasa mengumumkan jumlah penonton yang hadir adalah 78.542 orang!',
    curiosityQuestions: [
      'Pernahkah kamu melihat angka sebanyak ini di kehidupan nyata?',
      'Mengapa ada tanda titik (.) di antara angka 8 dan 5? Apa gunanya tanda titik itu?',
      'Bagaimana cara kamu membacanya jika diminta mengumumkannya di depan seluruh penonton?',
    ],
    hint: 'Detektif cilik, tanda titik itu seperti "jeda napas" yang memisahkan rombongan ribuan dan rombongan satuan!',
  },
  {
    id: 'satwa',
    title: 'Teka-Teki Populasi Satwa di Dua Cagar Alam',
    imageType: 'forest',
    compA: { name: 'Cagar Alam Rimba Raya', count: '75.400 ekor' },
    compB: { name: 'Cagar Alam Bukit Hijau', count: '75.040 ekor' },
    story:
      'Dua orang peneliti satwa mencatat jumlah burung jalak yang terlindungi. Sekilas angka mereka tampak sangat mirip karena sama-sama memakai angka 7, 5, 4, dan 0.',
    curiosityQuestions: [
      'Apakah jumlah burung di kedua cagar alam tersebut sama banyak?',
      'Mengapa angka 4 yang berpindah tempat bisa membuat nilainya sangat berbeda?',
      'Bagaimana cara kita membuktikan secara adil mana cagar alam yang memiliki satwa lebih banyak?',
    ],
    hint: 'Posisi tempat suatu angka ternyata punya kekuatan rahasia! Satu angka 4 bisa bernilai ratusan atau hanya puluhan.',
  },
];

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 1,
    question: 'Angka 6 pada bilangan 6.450 memiliki nilai tempat...',
    context: 'Mari kita ingat kembali pelajaran kelas 4 tentang bilangan ribuan!',
    options: [
      {
        id: 'A',
        text: 'Satuan',
        isCorrect: false,
        explanation:
          'Kurang tepat. Satuan berada di posisi paling kanan atau belakang (yaitu angka 0). Angka 6 berada di posisi paling kiri pada bilangan 4 angka.',
      },
      {
        id: 'B',
        text: 'Ratusan',
        isCorrect: false,
        explanation:
          'Belum tepat. Posisi ratusan pada bilangan 6.450 ditempati oleh angka 4, yang bernilai 400. Angka 6 berada di depan ratusan.',
      },
      {
        id: 'C',
        text: 'Ribuan',
        isCorrect: true,
        explanation:
          'Tepat sekali! Hebat! Pada bilangan 6.450, angka 6 berada pada tempat ribuan sehingga bernilai 6.000.',
      },
      {
        id: 'D',
        text: 'Puluh Ribuan',
        isCorrect: false,
        explanation:
          'Belum tepat. Bilangan 6.450 baru terdiri dari 4 digit (ribuan). Puluh ribuan membutuhkan bilangan 5 digit, seperti 60.000.',
      },
    ],
  },
  {
    id: 2,
    question: 'Bagaimana cara membaca bilangan 15.200 yang tepat?',
    context: 'Perhatikan tanda titik pemisah ribuan!',
    options: [
      {
        id: 'A',
        text: 'Satu lima ribu dua ratus',
        isCorrect: false,
        explanation:
          'Kurang tepat. Angka 1 dan 5 di depan tanda titik dibaca sebagai satu kesatuan bilangan, yaitu "lima belas", bukan dieja satu per satu "satu lima".',
      },
      {
        id: 'B',
        text: 'Lima belas ribu dua ratus',
        isCorrect: true,
        explanation:
          'Luar biasa! Benar sekali. Angka 15 di kelompok ribuan dibaca "lima belas ribu", lalu 200 dibaca "dua ratus".',
      },
      {
        id: 'C',
        text: 'Seratus lima puluh dua ribu',
        isCorrect: false,
        explanation:
          'Belum tepat. Jika "seratus lima puluh dua ribu", lambang bilangannya adalah 152.000 (ada tiga digit di depan tanda titik).',
      },
      {
        id: 'D',
        text: 'Lima belas ratus dua puluh',
        isCorrect: false,
        explanation:
          'Belum tepat. Di Indonesia, setelah angka ribuan kita menggunakan nama tempat ribuan ("lima belas ribu"), bukan "lima belas ratus".',
      },
    ],
  },
  {
    id: 3,
    question: 'Di antara dua bilangan berikut, manakah tanda perbandingan yang benar?\n4.850 ... 5.120',
    context: 'Trik membandingkan: lihat nilai tempat tertingginya (paling kiri)',
    options: [
      {
        id: 'A',
        text: '> (lebih besar dari)',
        isCorrect: false,
        explanation:
          'Kurang tepat. Nilai ribuan pada 4.850 adalah 4, sedangkan pada 5.120 adalah 5. Karena 4 lebih kecil dari 5, maka 4.850 tidak lebih besar dari 5.120.',
      },
      {
        id: 'B',
        text: '< (lebih kecil dari)',
        isCorrect: true,
        explanation:
          'Tepat sekali! Pintar! Angka ribuan 4 lebih kecil daripada 5 (4.000 < 5.000), sehingga 4.850 < 5.120.',
      },
      {
        id: 'C',
        text: '= (sama dengan)',
        isCorrect: false,
        explanation:
          'Belum tepat. Tanda sama dengan (=) hanya digunakan jika kedua bilangan memiliki angka dan nilai yang persis sama di setiap nilai tempat.',
      },
      {
        id: 'D',
        text: '≈ (kira-kira)',
        isCorrect: false,
        explanation:
          'Simbol ini adalah tanda taksiran/pembulatan, bukan tanda perbandingan pasti untuk membandingkan dua bilangan cacah.',
      },
    ],
  },
  {
    id: 4,
    question: 'Jika kamu memiliki bilangan 30.000 + 4.000 + 500 + 60 + 7, jika digabungkan menjadi...',
    context: 'Ini adalah bentuk panjang (dekomposisi) dari sebuah bilangan!',
    options: [
      {
        id: 'A',
        text: '34.567',
        isCorrect: true,
        explanation:
          'Hebat! Jawabanmu benar! 3 puluh ribuan (30.000) + 4 ribuan (4.000) + 5 ratusan (500) + 6 puluhan (60) + 7 satuan (7) menjadi 34.567.',
      },
      {
        id: 'B',
        text: '345.067',
        isCorrect: false,
        explanation:
          'Kurang tepat. Bilangan ini bernilai ratusan ribu (6 digit), sedangkan soal hanya memiliki puluh ribuan (5 digit).',
      },
      {
        id: 'C',
        text: '3.456',
        isCorrect: false,
        explanation:
          'Belum tepat. 3.456 hanya bernilai ribuan (4 digit), padahal kita memiliki 30.000 (puluh ribuan).',
      },
      {
        id: 'D',
        text: '34.657',
        isCorrect: false,
        explanation:
          'Hati-hati, angka ratusan dan puluhan tertukar! Ratusannya adalah 500 (angka 5) dan puluhannya adalah 60 (angka 6), jadi seharusnya 567 bukan 657.',
      },
    ],
  },
];

export const LEARNING_OBJECTIVES = [
  {
    code: 'TP-1',
    title: 'Membaca Bilangan Cacah sampai 100.000',
    desc: 'Peserta didik mampu melafalkan dan membaca lambang bilangan cacah 5 digit (hingga 100.000) dengan intonasi dan pelafalan yang tepat berdasarkan periode ribuan dan satuan.',
    indicator: 'Dapat menyebutkan nama bilangan 5 digit secara lancar sesuai pemisah ribuan.',
  },
  {
    code: 'TP-2',
    title: 'Menulis & Menentukan Nilai Tempat',
    desc: 'Peserta didik mampu menuliskan lambang bilangan cacah sampai 100.000 dan menguraikan nilai tempat (puluh ribuan, ribuan, ratusan, puluhan, satuan) serta bentuk panjangnya.',
    indicator: 'Mampu menyusun komposisi dan dekomposisi bilangan cacah secara tepat.',
  },
  {
    code: 'TP-3',
    title: 'Membandingkan Dua Bilangan Cacah',
    desc: 'Peserta didik mampu membandingkan dua bilangan cacah sampai 100.000 menggunakan relasi lebih besar (>), lebih kecil (<), atau sama dengan (=) melalui analisis nilai tempat paling kiri.',
    indicator: 'Mampu menentukan bilangan mana yang lebih besar/kecil dengan penalaran logis.',
  },
  {
    code: 'TP-4',
    title: 'Mengurutkan Bilangan Cacah',
    desc: 'Peserta didik mampu menyusun dan mengurutkan sekumpulan bilangan cacah sampai 100.000 baik dari nilai terkecil ke terbesar (menaik) maupun terbesar ke terkecil (menurun).',
    indicator: 'Mampu menyelesaikan masalah kontekstual yang melibatkan perurutan angka dan data.',
  },
];

export const SUMMATIVE_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    question: 'Lambang bilangan dari "Enam puluh empat ribu delapan ratus dua belas" adalah...',
    subMaterial: 'membaca',
    options: [
      { id: 'A', text: '64.812' },
      { id: 'B', text: '64.821' },
      { id: 'C', text: '640.812' },
      { id: 'D', text: '6.482' },
    ],
    correctAnswer: 'A',
    explanation:
      '"Enam puluh empat ribu" ditulis 64 pada periode ribuan. Diikuti tanda titik, lalu "delapan ratus dua belas" ditulis 812 pada periode satuan. Jadi ditulis 64.812.',
  },
  {
    id: 2,
    question: 'Pada bilangan 85.340, nilai angka dari angka 5 adalah...',
    subMaterial: 'nilai-tempat',
    options: [
      { id: 'A', text: '50' },
      { id: 'B', text: '500' },
      { id: 'C', text: '5.000' },
      { id: 'D', text: '50.000' },
    ],
    correctAnswer: 'C',
    explanation:
      'Angka 5 menempati nilai tempat "ribuan", sehingga nilai angkanya adalah 5 × 1.000 = 5.000.',
  },
  {
    id: 3,
    question: 'Toko Buku Cerdas menjual buku cerita seharga Rp47.650, sedangkan Toko Buku Pintar menjual buku yang sama seharga Rp47.560. Pernyataan perbandingan yang tepat adalah...',
    subMaterial: 'membandingkan',
    options: [
      { id: 'A', text: 'Rp47.650 < Rp47.560' },
      { id: 'B', text: 'Rp47.650 > Rp47.560' },
      { id: 'C', text: 'Rp47.650 = Rp47.560' },
      { id: 'D', text: 'Rp47.560 > Rp47.650' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mari bandingkan dari kiri: puluh ribuan sama (4), ribuan sama (7). Pada nilai tempat ratusan: 600 lebih besar dari 500 (6 > 5). Maka 47.650 > 47.560!',
  },
  {
    id: 4,
    question: 'Perhatikan empat bilangan berikut: 32.400, 31.900, 32.850, 31.250. Urutan bilangan tersebut dari yang TERKECIL ke TERBESAR adalah...',
    subMaterial: 'mengurutkan',
    options: [
      { id: 'A', text: '31.250, 31.900, 32.400, 32.850' },
      { id: 'B', text: '31.900, 31.250, 32.400, 32.850' },
      { id: 'C', text: '32.850, 32.400, 31.900, 31.250' },
      { id: 'D', text: '31.250, 32.400, 31.900, 32.850' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kelompok ribuan terkecil adalah 31 ribu: 31.250 lalu 31.900. Selanjutnya kelompok 32 ribu: 32.400 lalu 32.850. Jadi urutan menaiknya adalah 31.250, 31.900, 32.400, 32.850.',
  },
  {
    id: 5,
    question: 'Bentuk dekomposisi (penjumlahan panjang) dari bilangan 90.704 yang tepat adalah...',
    subMaterial: 'nilai-tempat',
    options: [
      { id: 'A', text: '90.000 + 700 + 4' },
      { id: 'B', text: '9.000 + 700 + 4' },
      { id: 'C', text: '90.000 + 7.000 + 40' },
      { id: 'D', text: '90.000 + 70 + 4' },
    ],
    correctAnswer: 'A',
    explanation:
      '9 puluh ribuan = 90.000, 0 ribuan = 0, 7 ratusan = 700, 0 puluhan = 0, 4 satuan = 4. Bentuk panjangnya cukup ditulis: 90.000 + 700 + 4.',
  },
  {
    id: 6,
    question: 'Tiga gunung di Indonesia memiliki ketinggian sebagai berikut:\n• Gunung Semeru: 3.676 m\n• Gunung Kerinci: 3.805 m\n• Gunung Rinjani: 3.726 m\nUrutan gunung dari yang PALING TINGGI ke yang paling rendah adalah...',
    subMaterial: 'mengurutkan',
    options: [
      { id: 'A', text: 'Semeru, Rinjani, Kerinci' },
      { id: 'B', text: 'Kerinci, Semeru, Rinjani' },
      { id: 'C', text: 'Kerinci, Rinjani, Semeru' },
      { id: 'D', text: 'Rinjani, Kerinci, Semeru' },
    ],
    correctAnswer: 'C',
    explanation:
      'Bandingkan ketinggiannya: 3.805 m (Kerinci) > 3.726 m (Rinjani) > 3.676 m (Semeru). Maka urutan dari tertinggi adalah Kerinci, Rinjani, lalu Semeru.',
  },
];
