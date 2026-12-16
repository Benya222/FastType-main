import { showToast } from "../../shared/toast";

function renderItemText(text) {
  return `<li class="search-result__item" data-id="${text.id}">
            <span>
              ${text.title}
            </span>
            <span id="wordsCount" class="search-result__words-count">
              ${text.word_count} words
            </span>
          </li>`;
}

export function createTextSearching({
  apiService,
  textListEl,
  filterSliderEl,
  filterModalEl,
}) {
  const loader = document.getElementById("loader");
  const textSearchEl = document.getElementById("textSearchInput");
  const textSearchBtnEl = document.getElementById("textSearchBtn");
  const filterModalBtnEl = document.getElementById("filterBtn");
  const scrollContainerEl = document.getElementById("scrollContainer");

  let textsController = null;
  let hasMore = true;
  let isLoading = false;
  let page = 1;

  function putTextItems(data) {
    const html = data.data.map(renderItemText).join("");

    if (Number(data.meta.page) > 1) {
      textListEl.insertAdjacentHTML("beforeend", html);
    } else {
      textListEl.innerHTML = html;
    }
  }

  async function fetchTextsByParams(per_page = null, options = {}) {
    const fromWordCount = Math.round(filterSliderEl.noUiSlider.get()[0]);
    const toWordCount = Math.round(filterSliderEl.noUiSlider.get()[1]);
    const query = textSearchEl.value;

    return await apiService.fetchTexts(
      {
        q: query,
        from_w_count: fromWordCount,
        to_w_count: toWordCount,
        per_page: per_page,
        page: page,
      },
      options,
    );
  }

  async function loadTextItems() {
    if (isLoading || !hasMore) return;

    isLoading = true;

    const controller = new AbortController();
    textsController = controller;

    try {
      const data = await fetchTextsByParams(30, {
        signal: controller.signal,
      });

      if (textsController !== controller) return;

      if (data.data.length === 0) {
        if (Number(data.meta.page) === 1) {
          textListEl.innerHTML = `<li style="text-align: center;">Not found</li>`;
        }

        hasMore = false;
        return;
      }

      putTextItems(data);
      hasMore = data.meta.has_next;
      page++;
    } catch (error) {
      if (error.name === "AbortError") return;

      showToast("Failed to load texts", "error");
    } finally {
      if (textsController === controller) {
        textsController = null;
        isLoading = false;
      }
    }
  }

  async function searchTexts() {
    textsController?.abort();

    hasMore = true;
    isLoading = false;
    page = 1;

    textListEl.innerHTML = "";

    scrollContainerEl.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    await loadTextItems();
  }

  function initTextSearching() {
    textSearchBtnEl.addEventListener("click", searchTexts);

    filterModalBtnEl.addEventListener("click", () => {
      filterModalEl.hidden = true;
      searchTexts();
    });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadTextItems();
        }
      },
      {
        root: scrollContainerEl,
        rootMargin: "300px",
        threshold: 0,
      },
    );

    observer.observe(loader);
  }

  return { initTextSearching, loadTextItems };
}
