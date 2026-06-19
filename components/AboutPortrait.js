import { aboutImage } from "../content/about.js";

function sparkle(name) {
  const span = document.createElement("span");
  span.className = `${aboutImage.sparkleClass} ${name}`;
  span.setAttribute("aria-hidden", "true");
  return span;
}

function glint(name) {
  const span = document.createElement("span");
  span.className = `${aboutImage.glintClass} ${name}`;
  span.setAttribute("aria-hidden", "true");
  return span;
}

function createAboutPortrait() {
  const wrap = document.createElement("section");
  wrap.className = aboutImage.wrapperClass;
  wrap.setAttribute("aria-label", "Portrait of Alysha Pursley with magical shimmer");

  const glow = document.createElement("div");
  glow.className = aboutImage.glowClass;
  glow.setAttribute("aria-hidden", "true");
  wrap.appendChild(glow);

  const frame = document.createElement("div");
  frame.className = aboutImage.frameClass;

  const img = document.createElement("img");
  img.src = aboutImage.src;
  img.alt = aboutImage.alt;
  img.loading = "eager";
  img.decoding = "async";
  frame.appendChild(img);
  wrap.appendChild(frame);

  ["s1", "s2", "s3", "s4", "s5", "s6"].forEach((name) => wrap.appendChild(sparkle(name)));
  ["g1", "g2", "g3"].forEach((name) => wrap.appendChild(glint(name)));

  return wrap;
}

export { createAboutPortrait };
