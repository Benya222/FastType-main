import { textListEl } from "../shared/dom";

const backdropEl = document.querySelector("[data-modal]");
const openTextModalEl = document.querySelector("[data-open-modal]");
const closeTextModalEl = document.querySelector("[data-close-modal]");

export function creatTextModal({ loadTextItems }) {
  function onOpenTextModal() {
    if (textListEl.children.length === 0) {
      loadTextItems();
    }
    backdropEl.classList.toggle("is-hidden");
    backdropEl.addEventListener("click", onBackdropClick);
  }

  function onCloseTextModal() {
    backdropEl.classList.toggle("is-hidden");
    backdropEl.removeEventListener("click", onBackdropClick);
  }

  function onBackdropClick(evt) {
    if (!evt.target.closest(".js-text-modal")) {
      backdropEl.classList.toggle("is-hidden");
      backdropEl.removeEventListener("click", onBackdropClick);
    }
  }

  function initTextModal() {
    openTextModalEl.addEventListener("click", onOpenTextModal);
    closeTextModalEl.addEventListener("click", onCloseTextModal);
  }

  return { initTextModal, onCloseTextModal };
}
