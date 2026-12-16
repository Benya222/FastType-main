import { ApiService } from "./services/ApiService";
import { TypingBox } from "./features/typing/typingBox";

import { createWordsSelection } from "./features/typing/wordSelection";
import { createTextSearching } from "./features/textSelection/searchTexts";
import { createTextSelector } from "./features/textSelection/textSelector";

import {
  textListEl,
  filterModalEl,
  filterSliderEl,
  wordsOptionsEl,
  typingNextBtn,
} from "./shared/dom";
import { creatTextModal } from "./features/textModal";
import { initFilterModal } from "./features/textSelection/filterModal";

import { createModeSelection } from "./features/typing/modeSelection";
import { initSlider } from "./features/textSelection/wordCountSlider";
import { initToast } from "./shared/toast";

export function initApp() {
  const apiService = new ApiService();
  const typingBox = new TypingBox();

  initToast();
  initSlider();
  initFilterModal();

  const wordsSelection = createWordsSelection({
    apiService,
    typingBox,
    wordsOptionsEl,
    typingNextBtn,
  });

  const textSearching = createTextSearching({
    apiService,
    textListEl,
    filterSliderEl,
    filterModalEl,
  });

  const loadTextItems = textSearching.loadTextItems;
  const textModal = creatTextModal({ loadTextItems });

  const closeTextModal = textModal.onCloseTextModal;
  const textSelector = createTextSelector({
    apiService,
    typingBox,
    textListEl,
    closeTextModal,
  });

  const setText = textSelector.setText;
  const modeSelection = createModeSelection({
    apiService,
    typingBox,
    setText,
    typingNextBtn,
  });

  wordsSelection.setWordsByOptions();

  wordsSelection.initWordsSelection();
  modeSelection.initModeSelection();
  textSearching.initTextSearching();
  textModal.initTextModal();
  textSelector.initTextSelector();
}
