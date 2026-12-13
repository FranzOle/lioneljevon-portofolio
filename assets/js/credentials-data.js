/**
 * Complete Bilingual Data for Credentials Page
 * Lionel Jevon's Portfolio
 */

const CREDENTIALS_DATA = {
  awards: [
    {
      id: "gayatama",
      title: {
        id: "Finalis — Gayatama 5 International Web Technologies Competition",
        en: "Finalist — Gayatama 5 International Web Technologies Competition"
      },
      tag: {
        id: "Internasional",
        en: "International"
      },
      year: "2026",
      team: { id: "Tim MBG", en: "Team MBG" },
      description: {
        id: "Platform pencocokan KKN (BaktiNusantara) yang memakai algoritma Haversine dan kecerdasan buatan (AI).",
        en: "KKN matching platform (BaktiNusantara) built with the Haversine algorithm and AI."
      },
      link: "projects.html#baktinusantara",
      linkText: {
        id: "Lihat Proyek",
        en: "View Project"
      }
    },
    {
      id: "inosains",
      title: {
        id: "Juara Favorit — LKTI Nasional Inosains",
        en: "Favorite Winner — Inosains National Scientific Paper Competition"
      },
      tag: {
        id: "Karya Tulis Ilmiah",
        en: "Scientific Paper"
      },
      year: "2026",
      team: {
        id: "Tingkat Nasional",
        en: "National Level"
      },
      description: {
        id: "Lomba karya tulis ilmiah tingkat nasional dengan fokus pada inovasi solusi teknologi dan rekayasa terapan.",
        en: "A national scientific paper competition focused on technology solutions and applied engineering."
      }
    },
    {
      id: "seo-gold",
      title: {
        id: "Medali Emas — SEO Bidang Informatika",
        en: "Gold Medal — SEO Informatics Field"
      },
      tag: {
        id: "Medali Emas",
        en: "Gold Medal"
      },
      year: "2025",
      team: {
        id: "Bidang Informatika",
        en: "Informatics Field"
      },
      description: {
        id: "Olimpiade sains dan kompetisi akademik bidang Informatika untuk mahasiswa dan siswa vokasi.",
        en: "Science olympiad and academic competition in Informatics for university and vocational students."
      }
    },
    {
      id: "lks-sidoarjo",
      title: {
        id: "Juara 2 — LKS IT Software Solutions for Business",
        en: "2nd Place — LKS IT Software Solutions for Business"
      },
      tag: {
        id: "Juara 2",
        en: "2nd Place"
      },
      year: "2024",
      team: "SMKN 2 Buduran",
      description: {
        id: "Lomba Kompetensi Siswa (LKS) Kabupaten Sidoarjo. Membuat aplikasi perangkat lunak bisnis lengkap dengan database dan aplikasi desktop.",
        en: "Sidoarjo Regency Vocational Student Skills Competition (LKS). Built a complete business software application with a database and a desktop app."
      }
    },
    {
      id: "kainnovation",
      title: {
        id: "Peserta — KAInnovation Challenge 2025",
        en: "Participant — KAInnovation Challenge 2025"
      },
      tag: {
        id: "Kompetisi Inovasi",
        en: "Innovation Challenge"
      },
      year: "2025",
      team: { id: "Tim Society.co", en: "Team Society.co" },
      description: {
        id: "Merancang solusi inovatif untuk tantangan industri bersama Tim Society.co.",
        en: "Designed innovative solutions for industry challenges together with Team Society.co."
      }
    }
  ],

  certificates: [
    {
      title: {
        id: "Sertifikat Kompetensi RPL — Mobile Development",
        en: "RPL Competency Certificate — Mobile Development"
      },
      issuer: "PT MASPION",
      date: {
        id: "Maret 2025",
        en: "March 2025"
      },
      category: "kompetensi",
      badge: {
        id: "Sertifikasi Industri",
        en: "Industry Certification"
      },
      description: {
        id: "Uji kompetensi resmi berstandar industri di bidang pengembangan aplikasi mobile.",
        en: "Official industry-standard competency test in mobile app development."
      }
    },
    {
      title: {
        id: "Sertifikat Kompetensi RPL — Web Development",
        en: "RPL Competency Certificate — Web Development"
      },
      issuer: "Pemerintah Provinsi Jawa Timur",
      date: {
        id: "Juni 2024",
        en: "June 2024"
      },
      category: "kompetensi",
      badge: {
        id: "Sertifikasi Pemerintah",
        en: "Government Certification"
      },
      description: {
        id: "Sertifikasi resmi pengembangan aplikasi web dari Dinas Tenaga Kerja & Pendidikan Pemprov Jatim.",
        en: "Official web development certification from the East Java provincial education and manpower office."
      }
    },
    {
      title: {
        id: "RevoU Software Engineering Coding Camp",
        en: "RevoU Software Engineering Coding Camp"
      },
      issuer: "RevoU",
      date: {
        id: "Mei 2026",
        en: "May 2026"
      },
      category: "dev",
      badge: "Software Engineering",
      description: {
        id: "Bootcamp intensif: arsitektur sistem modern, alur kerja agile, dan praktik terbaik software engineering.",
        en: "Intensive bootcamp on modern system architecture, agile workflows, and software engineering best practices."
      }
    },
    {
      title: {
        id: "Logicodix Web Development (React.js)",
        en: "Logicodix Web Development (React.js)"
      },
      issuer: "HIMTI UNESA",
      date: {
        id: "Desember 2025",
        en: "December 2025"
      },
      category: "dev",
      badge: "React.js",
      description: {
        id: "Pelatihan praktik arsitektur frontend berbasis komponen dengan React.js dan Hooks.",
        en: "Hands-on workshop on component-based frontend architecture with React.js and Hooks."
      }
    },
    {
      title: {
        id: "Project Management",
        en: "Project Management"
      },
      issuer: "Dicoding Indonesia",
      date: {
        id: "November 2025",
        en: "November 2025"
      },
      category: "kompetensi",
      badge: "Project Management",
      description: {
        id: "Prinsip manajemen proyek software, alur sprint, manajemen risiko, dan komunikasi tim.",
        en: "Software project management principles, sprint workflows, risk management, and team communication."
      }
    },
    {
      title: {
        id: "Intro to Data Analytics",
        en: "Intro to Data Analytics"
      },
      issuer: "RevoU",
      date: {
        id: "November 2025",
        en: "November 2025"
      },
      category: "core",
      badge: "Analytics",
      description: {
        id: "Dasar analisis data, pengolahan spreadsheet, dan visualisasi metrik bisnis.",
        en: "Data analysis basics, spreadsheet work, and business metric visualization."
      }
    },
    {
      title: {
        id: "Flutter Beginner (Apps with Flutter)",
        en: "Flutter Beginner (Apps with Flutter)"
      },
      issuer: "Cursa",
      date: {
        id: "September 2025",
        en: "September 2025"
      },
      category: "dev",
      badge: "Mobile / Flutter",
      description: {
        id: "Dasar-dasar widget tree, state management, dan navigasi di aplikasi mobile Flutter.",
        en: "Flutter basics: widget trees, state management, and navigation in mobile apps."
      }
    },
    {
      title: {
        id: "Fullstack Web Development",
        en: "Fullstack Web Development"
      },
      issuer: "Udemy",
      date: {
        id: "September 2025",
        en: "September 2025"
      },
      category: "dev",
      badge: "Fullstack Web",
      description: {
        id: "Membangun aplikasi web end-to-end dengan database, logika sisi server, dan REST API.",
        en: "Building web apps end to end with databases, server-side logic, and REST APIs."
      }
    },
    {
      title: {
        id: "Mastering Functions in C++",
        en: "Mastering Functions in C++"
      },
      issuer: "CodeSignal",
      date: {
        id: "Desember 2025",
        en: "December 2025"
      },
      category: "core",
      badge: "C++ Programming",
      description: {
        id: "Pengelolaan memori, pointer, function overloading, dan rekursi di C++.",
        en: "Memory management, pointers, function overloading, and recursion in C++."
      }
    },
    {
      title: {
        id: "Haskell Programming",
        en: "Haskell Programming"
      },
      issuer: "Dicoding Indonesia",
      date: {
        id: "Desember 2025",
        en: "December 2025"
      },
      category: "core",
      badge: "Functional / Haskell",
      description: {
        id: "Konsep pemrograman fungsional murni, immutability, dan pattern matching.",
        en: "Pure functional programming concepts, immutability, and pattern matching."
      }
    },
    {
      title: {
        id: "Certified C++ Programmer",
        en: "Certified C++ Programmer"
      },
      issuer: "Sololearn",
      date: "2025",
      category: "core",
      badge: "C++ Language",
      description: {
        id: "Sertifikasi sintaks C++ dasar sampai lanjut, OOP, desain class, dan polymorphism.",
        en: "Certification covering basic to advanced C++ syntax, OOP, class design, and polymorphism."
      }
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = CREDENTIALS_DATA;
}
