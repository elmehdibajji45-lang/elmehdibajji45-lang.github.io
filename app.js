(function () {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#pr-grid .pr-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const match = filter === "all" || category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });
})();
