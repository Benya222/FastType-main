import { showToast } from "../../shared/toast";
import { formatText } from "../../shared/utils";

export function createTextSelector({
  apiService,
  typingBox,
  textListEl,
  closeTextModal,
}) {
  const titleEl = document.getElementById("textTitle");
  const wordsEl = document.getElementById("textWords");
  let selectedTextController = null;

  async function setText(id) {
    selectedTextController?.abort();
    const controller = new AbortController();
    selectedTextController = controller;

    try {
      const data = await apiService.fetchTextById(id, {
        signal: controller.signal,
      });

      if (selectedTextController !== controller) return;

      typingBox.content = formatText(data.data.text);
      titleEl.textContent = data.data.title;
      wordsEl.textContent = data.data.word_count;
    } catch (error) {
      if (error.name === "AbortError") return;

      showToast("Failed to load text, please try again", "error");
    } finally {
      if (selectedTextController === controller) {
        selectedTextController = null;
      }
    }
  }

  function initTextSelector() {
    textListEl.addEventListener("click", (evt) => {
      const item = evt.target.closest("li[data-id]");
      if (!item || !textListEl.contains(item)) return;

      const textId = item.dataset.id;
      if (!textId) return;

      closeTextModal();
      setText(textId);
    });
  }

  return { initTextSelector, setText };
}
