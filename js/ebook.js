// Filter ebook
const filterToggles = document.querySelectorAll(".filter-toggle");

filterToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const filterItem = toggle.parentElement;
    filterItem.classList.toggle("active");
  });
});

// Pagination ebook (6 kartu per halaman)
function initEbookPagination() {
  const list = document.querySelector("#ebookList");
  const pagination = document.querySelector("#ebookPagination");
  if (!list) return;

  const cards = Array.from(list.querySelectorAll(".ebook-kursus-card"));
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(cards.length / perPage));
  let currentPage = 1;

  function renderPage(page) {
    currentPage = Math.min(Math.max(1, page), totalPages);
    const start = (currentPage - 1) * perPage;
    const end = start + perPage;

    cards.forEach((card, i) => {
      card.classList.toggle("is-hidden", !(i >= start && i < end));
    });

    if (!pagination) return;
    if (totalPages <= 1) {
      pagination.innerHTML = "";
      return;
    }

    let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>Prev</button>`;
    for (let i = 1; i <= totalPages; i++) {
      const active = i === currentPage;
      html += `<button type="button" class="page-btn ${active ? "active" : ""}" data-page="${i}" aria-current="${active ? "page" : "false"}">${i}</button>`;
    }
    html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>Next</button>`;
    pagination.innerHTML = html;
  }

  pagination?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    renderPage(Number(btn.dataset.page));
    list.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  renderPage(1);
}

initEbookPagination();
