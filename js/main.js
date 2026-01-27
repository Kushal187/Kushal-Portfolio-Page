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
  const greetingTag = document.querySelector(".dynamic-greeting");

  if (!greetingTag) return;

  const currentHour = new Date().getHours();
  let greetingText = "Hello";

  if (currentHour < 12) {
    greetingText = "Good Morning";
  } else if (currentHour < 18) {
    greetingText = "Good Afternoon";
  } else {
    greetingText = "Good Evening";
  }

  greetingTag.textContent = greetingText;
};

initGreeting();
initResearchCarousel();

/*
Review Comments:
In utils.js, Good job implementing the safeWriteClipboard utility function with proper error handling, wrapping the Clipboard API with a try-catch block.
In paperCarousel.js, Excellent use of guard clauses to validate required DOM elements and data before initialization.
*/
