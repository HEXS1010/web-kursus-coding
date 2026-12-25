(() => {
  const TUTORIALS = {
    "html-css": {
      tab: "HTML",
      label: "HTML & CSS",
      badge: "HTML",
      color: "#fff000",
      badgeColor: "#222",
      subtitle: "The Language for Building Web Pages",
      desc1: "HTML is the standard markup language for creating Web pages.",
      desc2: "This tutorial will teach you everything about HTML & CSS.",
      menu: [
        "HTML Home",
        "HTML Introduction",
        "HTML Editors",
        "HTML Basic Examples",
        "HTML Elements",
        "HTML Attributes",
        "HTML Headings",
        "HTML Paragraphs",
        "HTML Styles",
        "HTML Formatting",
        "HTML Quotations",
        "HTML Comments",
        "HTML Colors",
        "HTML CSS",
        "HTML Links",
        "HTML Images",
        "HTML Tables",
        "HTML Lists",
        "HTML Forms",
      ],
    },
    css: {
      tab: "CSS",
      label: "CSS",
      badge: "CSS",
      color: "#264de4",
      subtitle: "The Language for Styling Web Pages",
      desc1: "CSS describes how HTML elements are to be displayed on screen.",
      desc2:
        "This tutorial will teach you everything about CSS, from basics to responsive layouts.",
      menu: [
        "CSS Home",
        "CSS Introduction",
        "CSS Syntax",
        "CSS Selectors",
        "CSS How To",
        "CSS Comments",
        "CSS Colors",
        "CSS Backgrounds",
        "CSS Borders",
        "CSS Margins",
        "CSS Padding",
        "CSS Box Model",
        "CSS Display",
        "CSS Position",
        "CSS Flexbox",
        "CSS Grid",
        "CSS Responsive",
      ],
    },
    javascript: {
      tab: "JAVASCRIPT",
      label: "JavaScript",
      badge: "JS",
      color: "#f7df1e",
      badgeColor: "#222",
      subtitle: "The Programming Language of the Web",
      desc1: "JavaScript can update and change both HTML and CSS.",
      desc2:
        "This tutorial will teach you everything about JavaScript, from syntax to the DOM.",
      menu: [
        "JS Home",
        "JS Introduction",
        "JS Where To",
        "JS Output",
        "JS Statements",
        "JS Syntax",
        "JS Variables",
        "JS Operators",
        "JS Functions",
        "JS Arrays",
        "JS Objects",
        "JS DOM",
        "JS Events",
        "JS Classes",
        "JS Async",
      ],
    },
    sql: {
      tab: "SQL",
      label: "SQL",
      badge: "SQL",
      color: "#336791",
      subtitle: "The Language for Managing Databases",
      desc1:
        "SQL is a standard language for storing, manipulating and retrieving data in databases.",
      desc2:
        "This tutorial will teach you everything about SQL queries and database management.",
      menu: [
        "SQL Home",
        "SQL Introduction",
        "SQL Syntax",
        "SQL SELECT",
        "SQL WHERE",
        "SQL ORDER BY",
        "SQL INSERT",
        "SQL UPDATE",
        "SQL DELETE",
        "SQL JOIN",
        "SQL GROUP BY",
        "SQL CREATE TABLE",
      ],
    },
    python: {
      tab: "PYTHON",
      label: "Python",
      badge: "PY",
      color: "#3776ab",
      subtitle: "A Powerful, Easy to Learn Programming Language",
      desc1:
        "Python is a popular programming language used for web, data, and automation.",
      desc2:
        "This tutorial will teach you everything about Python, from basics to functions.",
      menu: [
        "Python Home",
        "Python Introduction",
        "Python Syntax",
        "Python Comments",
        "Python Variables",
        "Python Data Types",
        "Python Numbers",
        "Python Strings",
        "Python Lists",
        "Python Tuples",
        "Python Dictionaries",
        "Python If...Else",
        "Python Loops",
        "Python Functions",
        "Python Classes",
      ],
    },
    java: {
      tab: "JAVA",
      label: "Java",
      badge: "JAVA",
      color: "#e76f00",
      subtitle: "A Widely Used Object-Oriented Language",
      desc1:
        "Java is a programming language used to build applications, mobile apps, and enterprise systems.",
      desc2:
        "This tutorial will teach you everything about Java and object-oriented programming.",
      menu: [
        "Java Home",
        "Java Introduction",
        "Java Syntax",
        "Java Output",
        "Java Variables",
        "Java Data Types",
        "Java Operators",
        "Java If...Else",
        "Java Loops",
        "Java Arrays",
        "Java Strings",
        "Java Methods",
        "Java Classes",
        "Java Objects",
        "Java OOP",
      ],
    },
    "php-mysql": {
      tab: "PHP",
      label: "PHP & MySQL",
      badge: "PHP",
      color: "#777bb4",
      subtitle: "The Server-Side Scripting Language for the Web",
      desc1:
        "PHP is a server-side scripting language designed for web development and database integration.",
      desc2:
        "This tutorial will teach you how to build dynamic websites with PHP and MySQL.",
      menu: [
        "PHP Home",
        "PHP Introduction",
        "PHP Syntax",
        "PHP Comments",
        "PHP Variables",
        "PHP Echo",
        "PHP Data Types",
        "PHP Arrays",
        "PHP If...Else",
        "PHP Loops",
        "PHP Functions",
        "PHP Forms",
        "PHP MySQL",
        "PHP CRUD",
      ],
    },
    c: {
      tab: "C",
      label: "C",
      badge: "C",
      color: "#283593",
      subtitle: "The Foundation of Modern Programming",
      desc1:
        "C is a general-purpose programming language used for system software and embedded programming.",
      desc2:
        "This tutorial will teach you the fundamentals of C, including pointers and structures.",
      menu: [
        "C Home",
        "C Introduction",
        "C Syntax",
        "C Output",
        "C Variables",
        "C Data Types",
        "C Operators",
        "C If...Else",
        "C Loops",
        "C Functions",
        "C Arrays",
        "C Pointers",
        "C Structures",
      ],
    },
    cpp: {
      tab: "C++",
      label: "C++",
      badge: "C++",
      color: "#00599c",
      subtitle: "A Powerful Language with Object-Oriented Features",
      desc1:
        "C++ is a programming language with roots in C and support for object-oriented programming.",
      desc2:
        "This tutorial will teach you C++ from logic and OOP to data structures.",
      menu: [
        "C++ Home",
        "C++ Introduction",
        "C++ Syntax",
        "C++ Output",
        "C++ Variables",
        "C++ Data Types",
        "C++ Operators",
        "C++ If...Else",
        "C++ Loops",
        "C++ Functions",
        "C++ Arrays",
        "C++ Strings",
        "C++ OOP",
        "C++ Classes",
        "C++ Structures",
      ],
    },
    csharp: {
      tab: "C#",
      label: "C#",
      badge: "C#",
      color: "#68217a",
      subtitle: "A Modern Language for .NET Development",
      desc1:
        "C# is a modern, object-oriented programming language developed by Microsoft.",
      desc2:
        "This tutorial will teach you the basics of C# and .NET development.",
      menu: [
        "C# Home",
        "C# Introduction",
        "C# Syntax",
        "C# Output",
        "C# Variables",
        "C# Data Types",
        "C# Operators",
        "C# If...Else",
        "C# Loops",
        "C# Methods",
        "C# Classes",
        "C# OOP",
      ],
    },
    react: {
      tab: "REACT",
      label: "React",
      badge: "RE",
      color: "#61dafb",
      badgeColor: "#222",
      subtitle: "A JavaScript Library for Building User Interfaces",
      desc1:
        "React is used to build interactive and component-based user interfaces.",
      desc2:
        "This tutorial will teach you components, props, state, and hooks in React.",
      menu: [
        "React Home",
        "React Introduction",
        "React Getting Started",
        "React JSX",
        "React Components",
        "React Props",
        "React State",
        "React Events",
        "React Conditional Rendering",
        "React Lists",
        "React Forms",
        "React Hooks",
        "React Router",
      ],
    },
  };

  const buatEbook = (label, deskripsi, badge, color, badgeColor = "#fff") => ({
    tab: null,
    label,
    badge,
    color,
    badgeColor,
    subtitle: `Belajar ${label} dari Dasar hingga Praktis`,
    desc1: deskripsi,
    desc2: `E-book ${label} ini memandu kamu memahami konsep dan menerapkannya langsung.`,
    menu: [
      `${label} Home`,
      `${label} Introduction`,
      `${label} Dasar`,
      `${label} Konsep Inti`,
      `${label} Praktik`,
      `${label} Studi Kasus`,
      `${label} Rangkuman`,
    ],
  });

  Object.assign(TUTORIALS, {
    fullstack: buatEbook(
      "Fullstack",
      "Belajar pengembangan web dari sisi frontend hingga backend.",
      "FS",
      "#5b21b6",
    ),
    "network-engineering": buatEbook(
      "Network Engineering",
      "Belajar dasar jaringan komputer, konfigurasi, dan troubleshooting.",
      "NET",
      "#0e7490",
    ),
    "cloud-computing": buatEbook(
      "Cloud Computing",
      "Belajar konsep cloud, deployment, dan pengelolaan layanan awan.",
      "CLD",
      "#0284c7",
    ),
    "devops-automasi": buatEbook(
      "DevOps & Automasi",
      "Belajar CI/CD, deployment, dan otomatisasi alur kerja development.",
      "OPS",
      "#16a34a",
    ),
    "data-science-ai": buatEbook(
      "Data Science & AI",
      "Belajar analisis data, machine learning, dan dasar AI.",
      "AI",
      "#9333ea",
    ),
    "mobile-app-development": buatEbook(
      "Mobile App Development",
      "Belajar membuat aplikasi mobile untuk Android dan iOS.",
      "APP",
      "#ea580c",
    ),
  });

  const slug = new URLSearchParams(window.location.search).get("kursus");
  const data = TUTORIALS[slug] || TUTORIALS["html-css"];

  const el = (id) => document.getElementById(id);
  const tutorialHeading = el("tutorialHeading");
  const tutorialMenu = el("tutorialMenu");
  const heroTitle = el("heroTitle");
  const heroSubtitle = el("heroSubtitle");
  const heroDesc1 = el("heroDesc1");
  const heroDesc2 = el("heroDesc2");
  const startBtn = el("startBtn");
  const heroImage = el("heroImage");
  const heroBadge = el("heroBadge");
  const prevBtn = el("prevBtn");
  const nextBtn = el("nextBtn");
  const lessonTitle = el("lessonTitle");
  const lessonText = el("lessonText");
  const lessonBox = el("lessonBox");

  document.title = `${data.label} Tutorial | NextCode`;
  tutorialHeading.textContent = `${data.label} Tutorial`;
  heroTitle.textContent = `Learn ${data.label}`;
  heroSubtitle.textContent = data.subtitle;
  heroDesc1.textContent = data.desc1;
  heroDesc2.textContent = data.desc2;
  startBtn.textContent = `Start learning ${data.label} now »`;
  heroBadge.textContent = data.badge;
  heroImage.style.background = data.color;
  heroBadge.style.color = data.badgeColor || "#fff";

  document.querySelectorAll("#languageMenu a").forEach((link) => {
    link.classList.toggle("language-active", link.dataset.tab === data.tab);
  });

  let activeIndex = 0;
  const lastIndex = data.menu.length - 1;

  // simpan progress supaya tidak hilang saat refresh
  const storageKey = `progress-${TUTORIALS[slug] ? slug : "html-css"}`;
  let selesai = new Set();
  try {
    selesai = new Set(JSON.parse(localStorage.getItem(storageKey)) || []);
  } catch (e) {}

  // pembagian grup: [judul grup, jumlah materi]
  const groups = data.groups || [
    ["Pendahuluan", 2],
    [`Materi ${data.label}`, data.menu.length - 2],
  ];

  let nomor = 0;
  tutorialMenu.innerHTML = groups
    .map(([namaGrup, jumlah]) => {
      const items = data.menu
        .slice(nomor, nomor + jumlah)
        .map(
          (judul) => `
          <a href="#" data-index="${nomor++}">
            <i class="fa-regular fa-circle status"></i>
            <span>${judul}</span>
          </a>`,
        )
        .join("");

      return `
        <div class="menu-group">
          <button type="button" class="group-header" aria-expanded="true">
            <span class="group-icon"><i class="fa-regular fa-folder-open"></i></span>
            <span class="group-title">${namaGrup}<span class="group-count"></span></span>
            <i class="fa-solid fa-chevron-up group-arrow"></i>
          </button>
          <div class="group-items">${items}</div>
        </div>`;
    })
    .join("");

  const links = tutorialMenu.querySelectorAll("a[data-index]");

  function bukaTutup(group, tutup) {
    group.classList.toggle("tutup", tutup);
    group.querySelector(".group-header").setAttribute("aria-expanded", !tutup);
    group.querySelector(".group-icon i").className =
      `fa-regular ${tutup ? "fa-folder" : "fa-folder-open"}`;
  }

  function updateProgress() {
    links.forEach((link, i) => {
      link.querySelector(".status").className = selesai.has(data.menu[i])
        ? "fa-regular fa-circle-check status"
        : "fa-regular fa-circle status";
    });

    tutorialMenu.querySelectorAll(".menu-group").forEach((group) => {
      const total = group.querySelectorAll("a").length;
      const beres = group.querySelectorAll(".fa-circle-check").length;
      group.querySelector(".group-count").textContent = `${beres}/${total}`;
    });

    const jumlah = data.menu.filter((judul) => selesai.has(judul)).length;
    const persen = Math.round((jumlah / data.menu.length) * 100);
    el("progressPercent").textContent = `${persen}%`;
    el("progressFill").style.width = `${persen}%`;
    el("progressText").textContent =
      `${jumlah} dari ${data.menu.length} pelajaran selesai`;
  }

  function pilihMateri(index) {
    activeIndex = Math.min(Math.max(0, index), lastIndex);
    const judul = data.menu[activeIndex];

    links.forEach((link, i) => {
      link.classList.toggle("active", i === activeIndex);
    });
    bukaTutup(links[activeIndex].closest(".menu-group"), false);

    lessonTitle.textContent = judul;
    lessonText.textContent =
      activeIndex === 0
        ? `Selamat datang di tutorial ${data.label}. Pilih materi di sidebar atau klik "Next ❯" untuk mulai belajar.`
        : `Materi ${judul} — pelajari konsep dan contoh penerapannya dalam tutorial ${data.label} ini.`;

    prevBtn.disabled = activeIndex === 0;
    nextBtn.textContent = activeIndex === lastIndex ? "Selesai ✔" : "Next ❯";
    nextBtn.disabled = activeIndex === lastIndex && selesai.has(judul);
  }

  tutorialMenu.addEventListener("click", (e) => {
    const header = e.target.closest(".group-header");
    if (header) {
      const group = header.parentElement;
      bukaTutup(group, !group.classList.contains("tutup"));
      return;
    }

    const link = e.target.closest("a[data-index]");
    if (!link) return;
    e.preventDefault();
    pilihMateri(Number(link.dataset.index));
  });

  nextBtn.addEventListener("click", () => {
    selesai.add(data.menu[activeIndex]);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...selesai]));
    } catch (e) {}
    updateProgress();
    pilihMateri(activeIndex + 1);
  });

  prevBtn.addEventListener("click", () => pilihMateri(0));
  startBtn.addEventListener("click", () => {
    pilihMateri(1);
    lessonBox.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const home = activeIndex === 0;
  document.querySelector(".tutorial-heading").style.display = home
    ? ""
    : "none";
  document.querySelector(".tutorial-hero").style.display = home ? "" : "none";

  lessonText.innerHTML =
    MATERI[judul] ||
    (home
      ? `<p>Selamat datang di tutorial ${data.label}. Pilih materi di sidebar untuk mulai belajar.</p>`
      : `<p>Materi ${judul} belum ditulis.</p>`);

  nextBtn.textContent =
    activeIndex === lastIndex ? "Selesai ✔" : "Complete & Continue →";

  updateProgress();
  pilihMateri(0);
})();
