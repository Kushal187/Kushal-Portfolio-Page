// src/js/paperCarousel.js
import { qs, safeWriteClipboard, wrapIndex } from "./utils.js";

const buildTags = (tags = []) =>
    tags.map((t) => `<span class="skill-tag">${t}</span>`).join("");

const slideHtml = (paper) => `
  <div class="d-flex flex-column gap-2">
    <div class="d-flex flex-column gap-1">
      <h2 class="h5 slide-heading mb-0">${paper.shortName}: ${paper.title}</h2>
      <div class="text-subtle">
        Citations: <strong class="text-white">${paper.citations}</strong>
      </div>
    </div>

    <p class="text-subtle mb-0">${paper.summary}</p>

    <div class="d-flex flex-wrap gap-2 mt-1" aria-label="Paper tags">
      ${buildTags(paper.tags)}
    </div>

    <div class="mt-1">
      <a class="external-link text-decoration-none" href="${paper.link}" target="_blank" rel="noreferrer">
        Open publication →
      </a>
    </div>
  </div>
`;

export const initPaperCarousel = ({ root, papers }) => {
    const viewport = qs(".paper-display-area", root);
    const btnPrev = qs('[data-action="prev"]', root);
    const btnNext = qs('[data-action="next"]', root);
    const btnCopy = qs('[data-action="copy"]', root);
    const toggleAutoplay = qs('[data-action="autoplay"]', root);
    const statusEl = qs('[data-role="status"]', root);

    if (!viewport || !btnPrev || !btnNext || !btnCopy) return;
    if (!Array.isArray(papers) || papers.length === 0) return;

    let index = 0;
    let timerId = null;

    const setStatus = (msg) => {
        if (statusEl) statusEl.textContent = msg;
    };

    const render = () => {
        const paper = papers[index];
        viewport.innerHTML = slideHtml(paper);
        setStatus(`Paper ${index + 1} of ${papers.length}`);
    };

    const next = () => {
        index = wrapIndex(index + 1, papers.length);
        render();
    };

    const prev = () => {
        index = wrapIndex(index - 1, papers.length);
        render();
    };

    const stop = () => {
        if (timerId) {
            clearInterval(timerId);
            timerId = null;
        }
    };

    const start = () => {
        stop();
        timerId = setInterval(next, 4500);
    };

    btnNext.addEventListener("click", next);
    btnPrev.addEventListener("click", prev);

    btnCopy.addEventListener("click", async () => {
    const p = papers[index];
    const citation = p.apa || `${p.shortName}. ${p.link}`;

    const result = await safeWriteClipboard(citation);
    if (result.ok === true) setStatus("Copied APA citation to clipboard.");
    else setStatus("Copy failed. Please copy from the paper link manually.");
    });


    if (toggleAutoplay) {
        toggleAutoplay.addEventListener("change", (e) => {
            const on = e.target.checked === true;
            if (on) start();
            else stop();
        });
    }

    window.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
    });

    render();
    if (toggleAutoplay && toggleAutoplay.checked) {
    start();
    }
};
