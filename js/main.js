import { PAPERS } from "./data.js";
import { initPaperCarousel } from "./paperCarousel.js";
import { qs } from "./utils.js";

const initResearchCarousel = () => {
  const paperRoot = qs('[data-carousel="papers"]');
  if (paperRoot) {
    initPaperCarousel({ root: paperRoot, papers: PAPERS });
  }
};

initResearchCarousel();
