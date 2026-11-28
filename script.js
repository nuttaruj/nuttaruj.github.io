const translations = {
  th: {
    skip: "ข้ามไปยังเนื้อหาหลัก",
    "nav.services": "บริการ",
    "nav.projects": "ผลงาน GitHub",
    "nav.experience": "ประสบการณ์",
    "nav.stack": "ทักษะ",
    "nav.contact": "ติดต่อ",
    "hero.badge": "เปิดรับงาน Freelance และพิจารณา Full-time บางตำแหน่ง · กรุงเทพฯ / Remote",
    "hero.title1": "พัฒนาเว็บแอปและระบบธุรกิจ",
    "hero.title2": "WordPress & AI-Assisted Full Stack",
    "hero.subtitle": "ณัฐรุจน์ ศรัทธาน้อม (Nuttaruj Sattanom) — Tech Lead & Full Stack Developer ประสบการณ์กว่า 10 ปี พัฒนาเว็บแอปพลิเคชัน, ระบบ WordPress/WooCommerce และแบ็กเอนด์ธุรกิจ (คะแนนรีวิว 4.9–5.0 ★)",
    "hero.ctaProjects": "ดูผลงานบน GitHub",
    "hero.ctaFastwork": "Fastwork (4.9–5.0 ★)",
    "hero.location": "กรุงเทพมหานคร, ประเทศไทย",
    "metrics.exp": "ประสบการณ์พัฒนาเว็บ (ตั้งแต่ปี 2014)",
    "metrics.rating": "คะแนนรีวิวจากลูกค้าจริง",
    "metrics.focus": "เว็บไซต์ WordPress, Web App และ API",
    "metrics.lead": "วางสถาปัตยกรรม, API และส่งมอบงาน",
    "services.eyebrow": "ความเชี่ยวชาญ",
    "services.title": "บริการและระบบที่เชี่ยวชาญ",
    "services.desc": "ดูแลครบวงจรตั้งแต่วางโครงสร้าง พัฒนาระบบ ทดสอบอัตโนมัติ จนถึงส่งมอบและดูแลต่อ",
    "services.c1.badge": "ความถนัดหลัก",
    "services.c1.title": "Custom WordPress & WooCommerce",
    "services.c1.body": "พัฒนา Theme และ Plugin เฉพาะทาง (PHP), WP-CLI, เชื่อมต่อ REST API, ปรับแต่ง Elementor / Divi / Oxygen / Bricks, ACF, WPML, ปรับความเร็วเว็บ และย้ายโฮสติ้ง",
    "services.c2.badge": "เว็บแอปและระบบธุรกิจ",
    "services.c2.title": "Full Stack Web Application & ระบบธุรกิจ",
    "services.c2.body": "พัฒนาเว็บแอปพลิเคชันและ Dashboard ธุรกิจด้วย Next.js, React, TypeScript, Node.js, PostgreSQL / MySQL, Docker และ Cloudflare serverless",
    "services.c3.badge": "Open-Source Ecosystem",
    "services.c3.title": "AI-Assisted Dev & QA Automation",
    "services.c3.body": "พัฒนา MCP Servers และ Multi-CLI Workflow สำหรับ Codex, Claude Code, Cursor, Gemini พร้อมระบบทดสอบ UI, Accessibility และฐานข้อมูลอัตโนมัติด้วย Playwright / axe-core",
    "projects.eyebrow": "Open Source",
    "projects.title": "ผลงานเด่นบน GitHub",
    "featured.eyebrow": "Featured Live Apps · ทดลองใช้งานจริง",
    "featured.sub": "เว็บแอป Full Stack ออนไลน์บน Vercel",
    "p.liveDemo": "Live Demo ↗",
    "p.sourceCode": "Source Code ↗",
    "p.traceTitle": "TraceVane — ระบบสแกนสุขภาพเว็บ ความปลอดภัย & AI Search Audit",
    "p.traceDesc": "เครื่องมือสแกนสุขภาพเว็บ ความปลอดภัย (SSL/Headers) และความพร้อม AI Search (GEO) ในคลิกเดียว พร้อม 3D Signal Globe และ SSRF redirect-hop guard",
    "p.vouchTitle": "VouchDeck — ระบบใบเสนอราคา ใบกำกับภาษีไทย & Client Portal",
    "p.vouchDesc": "ระบบสร้างใบเสนอราคาและใบกำกับภาษีไทยแบบ 3D Interactive (VAT 7%, หัก ณ ที่จ่าย 3%, PromptPay QR, A4 PDF) พร้อม Client Portal และ Zero-Config Demo Mode",
    "p.slotTitle": "SlotLatch — ระบบจองคิวฝังเว็บ WordPress & กันจองซ้อน",
    "p.slotDesc": "ระบบจองคิวฝังเว็บ WordPress ด้วยโค้ดบรรทัดเดียว พร้อมตัวจำลองกันจองซ้อนแบบ Real-time (201 vs 409 lock) และ Dashboard แบ่งสิทธิ์ RBAC",
    "filter.all": "ทั้งหมด",
    "filter.wp": "WordPress",
    "filter.ai": "AI & QA",
    "p.wplab": "ชุดเครื่องมือจัดการและอัตโนมัติสำหรับ WordPress (Local, REST API, SSH, Docker) รองรับ Page Builders, WooCommerce และปลั๊กอินเสริม PHP",
    "p.docs": "หน้าแนะนำการใช้งาน ↗",
    "p.gold": "ปลั๊กอิน WordPress (PHP) และ Widget แสดงราคาทองคำสำหรับติดตั้งบนเว็บไซต์ธุรกิจและการเงิน",
    "p.hermes": "Add-on สำหรับ Home Assistant Supervisor รวม Hermes Agent และ Web UI ผ่าน Ingress พร้อม Setup Terminal รองรับสถาปัตยกรรม amd64 และ aarch64",
    "p.suiteTitle": "ชุดเครื่องมือ Rolepod AI & QA",
    "p.suiteDesc": "ชุดเครื่องมือ Open-Source สำหรับนักพัฒนา ครอบคลุม Multi-CLI Workflow (rolepod), ทดสอบ UI & WCAG ด้วย Playwright (uiproof), ตรวจ Schema PostgreSQL (dblab), ระบบความจำ Rust (brain) และตรวจ SEO/GEO/AEO (seo)",
    "exp.eyebrow": "ประวัติการทำงาน",
    "exp.title": "ประสบการณ์และการศึกษา",
    "exp.walnutzite": "วางสถาปัตยกรรมระบบและพัฒนาซอฟต์แวร์แบบ Full Stack",
    "exp.kyni": "วางโครงสร้างและพัฒนาแพลตฟอร์ม SEO Automation แบบ Full Stack",
    "exp.studio": "ออกแบบและพัฒนา Custom Web Application, ระบบธุรกิจ และโซลูชัน WordPress / WooCommerce ครบวงจรให้ลูกค้าองค์กร",
    "exp.fastwork": "พัฒนาเว็บไซต์ WordPress / WooCommerce, Custom Web Application และดูแลปรับปรุงระบบให้ลูกค้าธุรกิจและองค์กร (คะแนนรีวิว 4.9–5.0 ★)",
    "exp.mma": "พัฒนาส่วนติดต่อผู้ใช้ (Front-End) และเว็บไซต์ตามมาตรฐาน W3C Standards",
    "exp.eduTitle": "วิทยาศาสตรบัณฑิต (เทคโนโลยีสารสนเทศ) · มหาวิทยาลัยกรุงเทพ",
    "exp.eduDesc": "ภาษา: ภาษาไทย (เจ้าของภาษา / เชี่ยวชาญ) · ภาษาอังกฤษ (ระดับปานกลาง สื่อสารและทำงานได้)",
    "stack.eyebrow": "เทคโนโลยีที่ใช้",
    "stack.title": "Technical Stack",
    "stack.fe": "Frontend",
    "stack.be": "Backend, ฐานข้อมูล & Cloud",
    "stack.ai": "AI Coding Tools, QA & DevOps",
    "contact.eyebrow": "ติดต่องาน",
    "contact.title": "พร้อมร่วมงานทั้ง Freelance และ Full-time บางตำแหน่ง",
    "contact.desc": "ทำงานแบบ Remote ได้เต็มรูปแบบ (ประจำอยู่กรุงเทพฯ) รับงาน Freelance (ประเมินราคาตามขอบเขตงาน) และพิจารณาตำแหน่ง Full-Time ระดับ Tech Lead / Senior Full Stack ที่เหมาะสม",
    "contact.copy": "คัดลอก",
    "contact.copied": "คัดลอกแล้ว",
    "contact.emailBtn": "ส่งอีเมลติดต่อ"
  }
};

const originalEn = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  originalEn[el.dataset.i18n] = el.textContent;
});

let currentLang = "en";
const langBtn = document.getElementById("lang-toggle");

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (lang === "th" && translations.th[key]) {
      el.textContent = translations.th[key];
    } else if (originalEn[key]) {
      el.textContent = originalEn[key];
    }
  });
  langBtn.textContent = lang === "en" ? "TH" : "EN";
  try {
    localStorage.setItem("nuttaruj_lang", lang);
  } catch (_) {}
}

langBtn?.addEventListener("click", () => {
  applyLang(currentLang === "en" ? "th" : "en");
});

const params = new URLSearchParams(window.location.search);
const initialParam = params.get("lang");
let savedLang = null;
try {
  savedLang = localStorage.getItem("nuttaruj_lang");
} catch (_) {}
if (initialParam === "th" || (!initialParam && savedLang === "th")) {
  applyLang("th");
}

// Theme toggle
const themeBtn = document.getElementById("theme-toggle");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("nuttaruj_theme", theme);
  } catch (_) {}
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("nuttaruj_theme");
} catch (_) {}
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
}

themeBtn?.addEventListener("click", () => {
  const cur = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(cur === "dark" ? "light" : "dark");
});

// Project category filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    projectCards.forEach((card) => {
      const cats = (card.dataset.category || "").split(" ");
      card.classList.toggle("hidden", filter !== "all" && !cats.includes(filter));
    });
  });
});

// Spotlight cursor tracking
document.querySelectorAll(".spotlight").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
});

// Copy email
const copyBtn = document.getElementById("copy-email");
copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("nuttaruj@gmail.com");
    copyBtn.textContent = currentLang === "th" ? translations.th["contact.copied"] : "Copied!";
    setTimeout(() => {
      copyBtn.textContent = currentLang === "th" ? translations.th["contact.copy"] : "Copy";
    }, 1800);
  } catch (_) {
    window.location.href = "mailto:nuttaruj@gmail.com";
  }
});
