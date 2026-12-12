// Filter ebook
const filterToggles = document.querySelectorAll(".filter-toggle");

filterToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const filterItem = toggle.parentElement;
    filterItem.classList.toggle("active");
  });
});
