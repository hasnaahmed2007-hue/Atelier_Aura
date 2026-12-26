(function () {
  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-frames");
    const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll(".product-card"));

    if (!cards.length) return;

    let activeCategory = "all";

    function applyFilters() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

      cards.forEach((card) => {
        const category = (card.dataset.category || "").toLowerCase();
        const name = (card.dataset.name || card.textContent || "").toLowerCase();

        const matchesCategory = activeCategory === "all" || category === activeCategory;
        const matchesQuery = !query || name.includes(query);

        card.style.display = matchesCategory && matchesQuery ? "" : "none";
      });
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = (btn.dataset.filter || "all").toLowerCase();
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilters);
    }
  });
})();