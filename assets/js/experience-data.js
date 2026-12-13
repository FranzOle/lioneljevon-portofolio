/**
 * Complete Bilingual Data for Experience Page
 * Lionel Jevon's Portfolio
 */

const EXPERIENCE_DATA = {
  tech: [
    {
      id: "hexa-integra",
      role: {
        id: "Software Engineer Intern",
        en: "Software Engineer Intern"
      },
      period: {
        id: "Oktober 2024 – Maret 2025",
        en: "October 2024 – March 2025"
      },
      company: "CV Hexa Integra Mandiri IT Workshop, Sidoarjo",
      bullets: {
        id: [
          "Mengembangkan sistem informasi pergudangan Goodang, lengkap dengan asisten AI chatbot.",
          "Membuat modul frontend dengan Vue.js (JavaScript), REST API dengan Laravel (PHP), dan aplikasi mobile pendamping dengan Flutter (Dart).",
          "Memakai Git dan GitHub untuk version control dan review pull request, serta bekerja sama dengan tim untuk memenuhi kebutuhan klien."
        ],
        en: [
          "Built the Goodang warehouse information system, including an AI chatbot assistant.",
          "Built frontend modules with Vue.js (JavaScript), REST APIs with Laravel (PHP), and a companion mobile app with Flutter (Dart).",
          "Used Git and GitHub for version control and pull request reviews, and worked with the team to meet client requirements."
        ]
      },
      tags: ["Vue.js", "Laravel", "Flutter", "AI Chatbot", "Git / GitHub"]
    },
    {
      id: "gdoc-member",
      role: {
        id: "Member — Mobile Development",
        en: "Member — Mobile Development"
      },
      period: {
        id: "Oktober 2025 – Oktober 2026",
        en: "October 2025 – October 2026"
      },
      company: "Google Developer Group on Campus (GDGoC) UNESA",
      bullets: {
        id: [
          "Ikut study jam, workshop praktik, dan diskusi arsitektur seputar pengembangan aplikasi Android dan teknologi Google.",
          "Bekerja sama dengan anggota lintas bidang untuk memecahkan masalah pemrograman dengan framework mobile."
        ],
        en: [
          "Joined study jams, hands-on workshops, and architecture discussions on Android and Google technologies.",
          "Worked with members from other fields to solve programming problems using mobile frameworks."
        ]
      },
      tags: ["Android", "Google Tech", "Mobile Dev"]
    },
    {
      id: "skuling",
      role: {
        id: "Squad Mentor",
        en: "Squad Mentor"
      },
      period: {
        id: "Oktober 2025 – Mei 2026",
        en: "October 2025 – May 2026"
      },
      company: "Skuling",
      bullets: {
        id: [
          "Berbagi pengalaman dan tips belajar coding kepada siswa SMA dan mahasiswa baru, mulai dari persiapan akademik sampai mengenal dunia software."
        ],
        en: [
          "Shared experience and study tips on software development with high school students and university freshmen."
        ]
      },
      tags: ["Mentorship", "Community", "Education"]
    },
    {
      id: "gdg-iox",
      role: {
        id: "Peserta — GDG Surabaya IOX 2026",
        en: "Participant — GDG Surabaya IOX 2026"
      },
      period: {
        id: "2026",
        en: "2026"
      },
      company: "Google Developer Group Surabaya",
      bullets: {
        id: [
          "Mengikuti keynote dan sesi teknis tentang teknologi modern, arsitektur cloud, dan perkembangan Agentic AI."
        ],
        en: [
          "Attended keynotes and breakout sessions on modern technology, cloud architecture, and Agentic AI."
        ]
      },
      tags: ["Agentic AI", "Cloud", "Tech Conference"]
    }
  ],

  leadership: [
    {
      id: "gdoc-core",
      role: {
        id: "Core Team Concept Innovation",
        en: "Core Team Concept Innovation"
      },
      period: {
        id: "2026",
        en: "2026"
      },
      organization: "Google Developer Group on Campus (GDGoC) UNESA",
      description: {
        id: "Ikut merancang konsep program kerja, ide kegiatan teknis, dan inisiatif kolaborasi untuk komunitas developer mahasiswa di kampus.",
        en: "Helped shape work program concepts, technical event ideas, and collaboration initiatives for the campus student developer community."
      }
    },
    {
      id: "olivia-lead",
      role: {
        id: "Ketua Pelaksana — Workshop OLIVIA 2026",
        en: "Project Leader — OLIVIA 2026 Workshop"
      },
      period: {
        id: "April – Mei 2026",
        en: "April – May 2026"
      },
      organization: { id: "Fakultas Vokasi, Universitas Negeri Surabaya", en: "Faculty of Vocational Studies, Universitas Negeri Surabaya" },
      bullets: {
        id: [
          "Mengoordinasi persiapan dan pelaksanaan workshop persiapan olimpiade vokasi: menentukan tema, jadwal, dan kebutuhan acara.",
          "Menjembatani komunikasi antardivisi kepanitiaan, pihak dekanat, dan pemateri.",
          "Menyusun laporan pertanggungjawaban kegiatan (LPJ/SPJ)."
        ],
        en: [
          "Coordinated preparation and delivery of the vocational olympiad workshop, including theme, timeline, and event needs.",
          "Kept committee divisions, the faculty deanship, and speakers in sync.",
          "Wrote the official event accountability reports (LPJ/SPJ)."
        ]
      }
    },
    {
      id: "bem-risnovtek",
      role: {
        id: "Staf Departemen Riset & Inovasi Teknologi (Risnovtek)",
        en: "Staff of Research & Tech Innovation (Risnovtek)"
      },
      period: {
        id: "Februari 2026 – Sekarang",
        en: "February 2026 – Present"
      },
      organization: "BEM Fakultas Vokasi UNESA",
      description: {
        id: "Membantu program kerja riset dan inovasi teknologi, koordinasi antardepartemen, dan menyelesaikan tugas organisasi tepat waktu.",
        en: "Supported research and technology innovation programs, coordinated across departments, and delivered organizational tasks on time."
      }
    },
    {
      id: "additional-campus",
      items: [
        {
          title: {
            id: "Koordinator Sie Perlengkapan — LKMM-TM BEM Vokasi",
            en: "Logistics Coordinator — LKMM-TM BEM Vokasi"
          },
          period: { id: "September 2026", en: "September 2026" },
          desc: {
            id: "Mengoordinasi logistik, peralatan, dan kesiapan tim lapangan.",
            en: "Coordinated equipment, supplies, and field team readiness for the leadership training."
          }
        },
        {
          title: {
            id: "PIC / Pendamping Gugus — PKKMB Fakultas Vokasi",
            en: "Cohort Facilitator (PIC) — PKKMB Faculty of Vocational Studies"
          },
          period: { id: "Agustus 2026", en: "August 2026" },
          desc: {
            id: "Mendampingi gugus mahasiswa baru selama orientasi dan mengurus kebutuhan gugus.",
            en: "Guided a cohort of freshmen through orientation and handled the cohort's needs."
          }
        },
        {
          title: {
            id: "Liaison Officer (LO) — Olimpiade Vokasi Indonesia (OLIVIA 2026)",
            en: "Liaison Officer (LO) — Indonesian Vocational Olympiad (OLIVIA 2026)"
          },
          period: { id: "Agustus 2026", en: "August 2026" },
          desc: {
            id: "Mendampingi delegasi peserta lomba nasional dan membantu komunikasi di lapangan.",
            en: "Assisted national competition delegations and helped with on-site communication."
          }
        },
        {
          title: {
            id: "Sekretaris — English Club SMKN 2 Buduran",
            en: "Secretary — English Club SMKN 2 Buduran"
          },
          period: "2022 – 2025",
          desc: {
            id: "Mengurus surat-menyurat, notulen rapat, dan program latihan diskusi bahasa Inggris.",
            en: "Handled correspondence, meeting minutes, and English discussion and practice sessions."
          }
        }
      ]
    }
  ],

  education: [
    {
      id: "unesa",
      institution: "Universitas Negeri Surabaya (UNESA)",
      period: {
        id: "Agustus 2025 – 2029",
        en: "August 2025 – 2029"
      },
      major: {
        id: "D4 Manajemen Informatika • Fakultas Vokasi",
        en: "Bachelor of Applied Science in Informatics Management • Faculty of Vocational Studies"
      },
      gpa: { id: "3,87", en: "3.87" },
      gpaLabel: {
        id: "Indeks Prestasi Kumulatif (IPK)",
        en: "Cumulative Grade Point Average (GPA)"
      },
      description: {
        id: "Program studi terapan (vokasi) yang mencakup rekayasa sistem informasi, arsitektur database, pengembangan aplikasi web dan mobile sesuai standar industri, serta manajemen proyek TI.",
        en: "Applied vocational program covering information systems engineering, database design, industry-standard web and mobile development, and IT project management."
      }
    },
    {
      id: "smkn2",
      institution: "SMK Negeri 2 Buduran, Sidoarjo",
      period: {
        id: "Juli 2022 – Mei 2025",
        en: "July 2022 – May 2025"
      },
      major: {
        id: "Rekayasa Perangkat Lunak (RPL)",
        en: "Software Engineering (RPL)"
      },
      description: {
        id: "Dasar-dasar Object Oriented Programming (OOP), database relasional MySQL, pengembangan aplikasi web, dan software solutions.",
        en: "Foundations in Object-Oriented Programming (OOP), relational MySQL databases, web development, and software solutions."
      },
      bullets: {
        id: [
          "Juara 2 LKS tingkat Kabupaten Sidoarjo bidang IT Software Solutions for Business (2024).",
          "Pengurus inti sekaligus Sekretaris English Club sekolah."
        ],
        en: [
          "2nd Place at the Sidoarjo Regency LKS in IT Software Solutions for Business (2024).",
          "Core board member and Secretary of the school's English Club."
        ]
      }
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = EXPERIENCE_DATA;
}
