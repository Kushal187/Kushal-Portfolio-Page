import { PAPERS } from "./data.js";
import { initPaperCarousel } from "./paperCarousel.js";
import { qs } from "./utils.js";

const initResearchCarousel = () => {
  const paperRoot = qs('[data-carousel="papers"]');
  if (paperRoot) {
    initPaperCarousel({ root: paperRoot, papers: PAPERS });
  }
};

// Javascript addition to set dynamic greeting based on time of day (Own implementation)
const initGreeting = () => {
  const greetingElement = document.querySelector(".dynamic-greeting");
  
  if (!greetingElement) return;

  const currentHour = new Date().getHours();
  let greetingText = "Hello";

  if (currentHour < 12) {
    greetingText = "Good Morning";
  } else if (currentHour < 18) {
    greetingText = "Good Afternoon";
  } else {
    greetingText = "Good Evening";
  }

  greetingElement.textContent = greetingText;
};

initGreeting();
initResearchCarousel();
