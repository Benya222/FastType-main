const toastContainer = document.querySelector(".toast");

const toastCloseBtn = toastContainer.querySelector(".toast-btn-js");
const toastIconUse = toastContainer.querySelector("#toastIconUse");
const toastMsg = toastContainer.querySelector("#toastMsg");

export function initToast() {
  toastCloseBtn.addEventListener("click", () => {
    toastContainer.classList.remove("success", "error", "info");
  });
}

export function showToast(message, type = "info") {
  const DEFAULT_ICON_PATH = new URL("../../images/sprite.svg", import.meta.url)
    .href;

  switch (type) {
    case "success":
      toastIconUse.setAttribute("href", `${DEFAULT_ICON_PATH}#icon-success`);
      break;
    case "error":
      toastIconUse.setAttribute("href", `${DEFAULT_ICON_PATH}#icon-error`);
      break;
    case "info":
      toastIconUse.setAttribute("href", `${DEFAULT_ICON_PATH}#icon-info`);
      break;
    default:
      toastIconUse.setAttribute("href", `${DEFAULT_ICON_PATH}#icon-info`);
  }

  toastMsg.textContent = message;

  toastContainer.classList.remove("success", "error", "info");
  toastContainer.classList.add(type);
}
