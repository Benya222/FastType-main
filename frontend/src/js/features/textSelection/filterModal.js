import { filterModalEl } from "../../shared/dom";

const openFilterModalEl = document.getElementById("openFilterModal");

export function initFilterModal() {
  openFilterModalEl.addEventListener("click", () => {
    filterModalEl.hidden = !filterModalEl.hidden;
  });
}
