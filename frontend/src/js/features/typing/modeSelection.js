import { formatText } from "../../shared/utils";

const wordsOptionsEl = document.getElementById("words-options");
const textOptionsEl = document.getElementById("text-options");

const chooseOptionEl = document.querySelectorAll("input[name='words-or-text']");

export function createModeSelection({ apiService, typingBox, setText }) {
  function selectOption(evt) {
    if (evt.currentTarget.value === "words") {
      wordsOptionsEl.hidden = false;
      textOptionsEl.hidden = true;

      typingBox.content = apiService.wordsContent;
    } else {
      wordsOptionsEl.hidden = true;
      textOptionsEl.hidden = false;

      if (apiService.textContent === null) {
        setText(1);
        return;
      }

      typingBox.content = formatText(apiService.textContent);
    }
  }

  function initModeSelection() {
    chooseOptionEl.forEach((radio) => {
      radio.addEventListener("change", selectOption);
    });
  }

  return { initModeSelection };
}
