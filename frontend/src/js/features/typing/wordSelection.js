import { showToast } from "../../shared/toast";

export function createWordsSelection({
  apiService,
  typingBox,
  wordsOptionsEl,
  typingNextBtn,
}) {
  let wordsController = null;

  async function setWordsByOptions() {
    const difficult = document.querySelector(
      'input[name="difficulty"]:checked',
    );
    const count = document.querySelector('input[name="words-count"]:checked');

    wordsController?.abort();
    const controller = new AbortController();
    wordsController = controller;

    try {
      const data = await apiService.fetchWords(difficult.value, count.value, {
        signal: controller.signal,
      });

      if (wordsController !== controller) return;

      typingBox.content = data.data;
    } catch (error) {
      if (error.name === "AbortError") return;

      showToast("Failed to load words, please try again", "error");
    } finally {
      if (wordsController === controller) {
        wordsController = null;
      }
    }
  }

  function initWordsSelection() {
    wordsOptionsEl.addEventListener("change", (evt) => {
      if (!evt.target.closest("input")) return;

      setWordsByOptions();
    });
    typingNextBtn.addEventListener("click", setWordsByOptions);
  }

  return { initWordsSelection, setWordsByOptions };
}
