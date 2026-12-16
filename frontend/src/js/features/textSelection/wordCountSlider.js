import noUiSlider from "nouislider";
import { filterSliderEl } from "../../shared/dom";

const filterFromCountEl = document.getElementById("filterFromCount");
const filterToCountEl = document.getElementById("filterToCount");

function onSliderUpdate(values) {
  filterFromCountEl.textContent = Math.round(values[0]);
  filterToCountEl.textContent = Math.round(values[1]);
}

export function initSlider() {
  noUiSlider.create(filterSliderEl, {
    start: [20, 250],
    margin: 1,
    range: {
      min: [20],
      max: [250],
    },
    connect: true,
  });
  filterSliderEl.noUiSlider.on("update", onSliderUpdate);
}
