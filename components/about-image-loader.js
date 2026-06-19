import { createAboutPortrait } from "./AboutPortrait.js";

function insertAboutPortrait() {
  if (document.querySelector(".alysha-about-image-wrap")) return;

  const main = document.querySelector("main") || document.body;
  const headings = Array.from(document.querySelectorAll("h1, h2, h3"));
  const aboutHeading = headings.find((heading) => /About\s+Alysha|About\s+Me|About/i.test(heading.textContent || ""));
  const target = aboutHeading ? aboutHeading.closest("section, article, div, main") : main;
  if (!target) return;

  const portrait = createAboutPortrait();

  // Put the image at the top of the About page content.
  const firstChild = Array.from(target.children).find((child) => !child.matches("script, style"));
  if (firstChild) {
    target.insertBefore(portrait, firstChild);
  } else {
    target.appendChild(portrait);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", insertAboutPortrait);
} else {
  insertAboutPortrait();
}
