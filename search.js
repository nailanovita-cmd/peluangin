const pages = [
  { file: "beasiswa.html", name: "Beasiswa" },
  { file: "magang.html", name: "Magang" },
  { file: "volunteer.html", name: "Volunteer" },
  { file: "kompetisi.html", name: "Kompetisi" },
  { file: "seminar.html", name: "Seminar" },
  { file: "exchange.html", name: "Exchange" }
];

const params = new URLSearchParams(window.location.search);
const keyword = (params.get("q") || "").trim();
const title = document.getElementById("search-title");
const desc = document.getElementById("search-desc");
const resultArea = document.getElementById("search-results");

function cleanText(element) {
  return element ? element.innerText.replace(/\s+/g, " ").trim() : "";
}

async function searchOpportunities() {
  if (!keyword) {
    title.textContent = "Masukkan kata kunci pencarian";
    desc.textContent = "Gunakan kolom pencarian di bagian atas untuk mencari informasi.";
    resultArea.innerHTML = '<div class="empty-state">Contoh kata kunci: beasiswa, magang mahasiswa, volunteer pendidikan, atau student exchange.</div>';
    return;
  }

  title.textContent = `Hasil untuk “${keyword}”`;
  desc.textContent = "Pencarian dilakukan pada informasi peluang yang tersedia di halaman kategori Peluangin.";

  const allCards = [];
  for (const page of pages) {
    try {
      const response = await fetch(page.file);
      if (!response.ok) continue;
      const html = await response.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      doc.querySelectorAll(".card").forEach(card => {
        const name = cleanText(card.querySelector("h3"));
        const content = cleanText(card);
        const link = card.querySelector(".card-actions a.btn");
        allCards.push({ name, content, category: page.name, url: page.file });
      });
    } catch (error) {
      console.error(`Tidak dapat membaca ${page.file}`, error);
    }
  }

  const words = keyword.toLocaleLowerCase("id-ID").split(/\s+/).filter(Boolean);
  const matches = allCards.filter(item => {
    const text = `${item.name} ${item.content} ${item.category}`.toLocaleLowerCase("id-ID");
    return words.every(word => text.includes(word));
  });

  if (matches.length === 0) {
    resultArea.innerHTML = '<div class="empty-state">Belum ada informasi yang cocok. Coba kata kunci yang lebih umum atau pilih salah satu kategori di menu.</div>';
    return;
  }

  resultArea.innerHTML = matches.map(item => `
    <article class="result-card">
      <span class="tag">${item.category.toUpperCase()}</span>
      <h3>${item.name}</h3>
      <p>${item.content.slice(0, 260)}${item.content.length > 260 ? "…" : ""}</p>
      <a href="${item.url}" target="_blank" rel="noopener">Buka informasi program ↗</a>
    </article>
  `).join("");
}

searchOpportunities();
