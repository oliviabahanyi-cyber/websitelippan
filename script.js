/* ===== DATA (edit bagian ini saja untuk mengganti isi website) ===== */
const skills = ["News Writing", "Scriptwriting", "Content Planning", "Content Research",
  "Social Media Management", "Copywriting", "Voice Over", "Team Collaboration",
  "Time Management", "Creative Thinking"];

const tools = [
  { name: "W", color: "#2b579a" }, { name: "X", color: "#217346" },
  { name: "P", color: "#d24726" }, { name: "Ca", color: "#7d2ae8" },
  { name: "Cc", color: "#222" }, { name: "Tk", color: "#111" }
];

const timeline = [
  { year: "2026 – Sekarang", title: "Mahasiswa Sistem Informasi", place: "Universitas Tanjungpura)" },
  { year: "Mei 2026", title: "Kenaikan Rank Game", place: "Mencapai Rank Imortal di Mobile Legend" },
  { year: "2024-2026", title: "Drumband Nada Juang Bahana", place: "Pemain alat Bell" },
  { year: "Juni 2025", title: "Olimpiade Sains Nasional", place: "Menjadi peserta OSN Kimia" }
];

/* Rangkuman materi PARTISI. Ganti isinya sesuai materi yang kamu terima.
   Pastikan SEMUA sesi tercantum, dari pembukaan sampai penutupan. */
const materi = [
  {
    icon: "🏛️",
    title: "Partisi 1 – Materi 1: Tentang HMSI",
    speaker: "Nabil Nur Fauzan & Syukri",
    summary: "HMSI (Himpunan Mahasiswa Sistem Informasi) dibentuk pada 23 Juli 2016 sebagai sarana komunikatif, akomodatif, penyambung akademik dan non-akademik, serta penyalur informasi lomba.",
    points: [
      "Dibentuk pada 23 Juli 2016",
      "Sarana komunikatif, akomodatif, serta penyambung akademik dan non-akademik",
      "Menyalurkan informasi tentang lomba-lomba",
      "Visi & Misi: Mewujudkan mahasiswa Sistem Informasi MIPA yang inovatif dan adaptif"
    ],
    insight: "Memahami peran HMSI sebagai wadah mahasiswa Sistem Informasi untuk berkembang secara akademik maupun non-akademik."
  },
  {
    icon: "💻",
    title: "Partisi 1 – Materi 2: Sistem Informasi",
    speaker: "Devi Gusmitaa",
    summary: "Sistem Informasi merupakan hubungan antara Teknologi, Manajemen, dan Bisnis, disertai penerapan etika berkomunikasi di lingkungan perkuliahan.",
    points: [
      "Sistem Informasi menghubungkan Teknologi, Manajemen, dan Bisnis",
      "Etika berkomunikasi di lingkungan perkuliahan",
      "Memperhatikan sopan santun dalam menyampaikan gagasan",
      "Berkomunikasi hanya pada saat jam kerja"
    ],
    insight: "Belajar bahwa mahasiswa Sistem Informasi tidak hanya memahami teknologi, tetapi juga manajemen, bisnis, dan etika komunikasi profesional."
  },
  {
    icon: "🎤",
    title: "Partisi 2 – Materi 1: Public Speaking",
    speaker: "Irwansyah",
    summary: "Teknik memengaruhi pendengar di depan khalayak ramai dengan menjaga penampilan, tata bahasa terstruktur, kontak mata, dan gestur berbicara.",
    points: [
      "Teknik memengaruhi pendengar di depan umum / khalayak ramai",
      "Menjaga penampilan yang rapi dan tata bahasa yang terstruktur",
      "Menjaga kontak mata dengan pendengar",
      "Mengatur gestur saat berbicara agar pendengar nyaman dan percaya"
    ],
    insight: "Public speaking yang efektif dibangun dari persiapan tata bahasa serta penyampaian nonverbal seperti kontak mata dan gestur."
  },
  {
    icon: "🧠",
    title: "Partisi 2 – Materi 2: Psikologi",
    speaker: "Fitri",
    summary: "Pentingnya menjaga kesehatan psikologi mahasiswa di masa transisi SMA ke perkuliahan dan mengenal diri lebih dalam melalui Kompas Jiwa.",
    points: [
      "Masa transisi SMA ke perkuliahan memiliki budaya belajar berbeda yang rentan memicu stres",
      "Mengenal diri lebih dalam dengan menulis hal-hal yang dialami melalui Kompas Jiwa",
      "5 poin Kompas Jiwa: Titik Balik, Modal Awal, Celah Pertumbuhan, Potensi Diri, dan Arah Hidup"
    ],
    insight: "Menjaga kesehatan mental sangat penting saat adaptasi kuliah, dan refleksi Kompas Jiwa membantu memetakan potensi serta arah hidup."
  }
];

const gallery = [
  { img: "moodboard-1.jpg", label: "Gambar 1 (Stranger Things)" },
  { img: "moodboard-2.jpg", label: "Gambar 2" },
  { img: "dokumentasi-syuting.jpg", label: "Gambar 3" }
];

/* ===== FUNGSI BANTU ===== */
const $ = (id) => document.getElementById(id);

function renderBasics() {
  $("skills").innerHTML = skills.map(s => `<span>${s}</span>`).join("");
  $("tools").innerHTML = tools.map(t => `<div class="tool" style="background:${t.color}">${t.name}</div>`).join("");
  $("timeline").innerHTML = timeline.map(t => `
    <div class="t-item"><span class="year">${t.year}</span><h3>${t.title}</h3><p>${t.place}</p></div>`).join("");
  $("gallery").innerHTML = gallery.map(g =>
    typeof g === "string"
      ? `<div>${g}</div>`
      : `<div class="has-img"><img src="${g.img}" alt="${g.label}"><span class="caption">${g.label}</span></div>`
  ).join("");
}

/* ===== KARTU MATERI ===== */
function renderCards(list) {
  $("count").textContent = `${list.length} materi`;
  $("cards").innerHTML = list.map(m => `
    <article class="card" data-index="${materi.indexOf(m)}">
      <span class="no">Materi ${materi.indexOf(m) + 1}</span>
      <span class="icon">${m.icon}</span>
      <h3>${m.title}</h3>
      <span class="speaker">Pemateri: ${m.speaker}</span>
      <p>${m.summary}</p>
      <span class="more">Baca selengkapnya →</span>
    </article>`).join("") || "<p>Materi tidak ditemukan.</p>";
}

function openModal(i) {
  const m = materi[i];
  $("modalContent").innerHTML = `
    <h2>${m.icon} ${m.title}</h2>
    <p><em>Pemateri: ${m.speaker}</em></p>
    <h4>Ringkasan</h4><p>${m.summary}</p>
    <h4>Poin Penting</h4><ul>${m.points.map(p => `<li>${p}</li>`).join("")}</ul>
    <h4>Refleksi Pribadi</h4><p>${m.insight}</p>`;
  $("modal").classList.add("open");
  $("modal").setAttribute("aria-hidden", "false");
}
function closeModal() {
  $("modal").classList.remove("open");
  $("modal").setAttribute("aria-hidden", "true");
}

/* ===== EVENT ===== */
$("cards").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (card) openModal(card.dataset.index);
});
$("closeModal").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

$("search").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  renderCards(materi.filter(m => (m.title + m.speaker + m.summary).toLowerCase().includes(q)));
});

$("navToggle").addEventListener("click", () => $("navMenu").classList.toggle("open"));
document.querySelectorAll("#navMenu a").forEach(a => a.addEventListener("click", () => $("navMenu").classList.remove("open")));

/* Foto cadangan jika file foto belum ada */
const fallback = "data:image/svg+xml;utf8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><rect width='300' height='300' fill='#a9bbd0'/><text x='150' y='175' font-size='90' text-anchor='middle' fill='#fffaf0' font-family='sans-serif'>FF</text></svg>");
document.querySelectorAll(".photo").forEach(img => img.addEventListener("error", () => { img.src = fallback; }));

/* Menu aktif saat scroll */
const sections = document.querySelectorAll("main section");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  document.querySelectorAll("#navMenu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

/* ===== JALANKAN ===== */
renderBasics();
renderCards(materi);
