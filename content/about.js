// About page content.
// The portrait image is intentionally at the top so it is easy to find and replace.

export const aboutImage = {
  src: "images/about/alysha.png",
  alt: "Alysha Pursley",
  wrapperClass: "alysha-about-image-wrap",
  frameClass: "alysha-about-image-frame",
  glowClass: "alysha-about-image-glow",
  sparkleClass: "alysha-about-sparkle",
  glintClass: "alysha-about-glint"
};

export const aboutContent = {
  eyebrow: "About Me",
  title: "Alysha Pursley",
  subtitle: "Software developer, front-end problem-solver, and professional chaos organizer.",
  image: aboutImage,
  intro: [
    "I’m Alysha Pursley, a software development graduate who likes building things that are useful, readable, and not held together by digital duct tape. I’m drawn to front-end development, practical tools, and projects that make information easier to understand without making people fight the interface first.",
    "My background is not a straight little career hallway. It is more of a weirdly useful maze: recovery housing, customer service, e-commerce, software development, documentation, and a lot of problem-solving in places where the instructions were either missing or lying.",
    "I like personality in a project, but I also like the buttons to work. My work usually lands somewhere between polished, slightly witchy, and aggressively practical. Pretty is nice. Pretty plus functional is the actual goal."
  ],
  highlights: [
    {
      title: "What I build",
      text: "Interactive websites, portfolio systems, small utilities, dashboards, documentation, and project demos that explain themselves before anyone has to ask three follow-up questions."
    },
    {
      title: "How I work",
      text: "I break messy projects into pieces, test the pieces, document the decisions, and try not to pretend vague requirements are a personality trait."
    },
    {
      title: "What I care about",
      text: "Clear navigation, useful content, accessible design, working links, honest documentation, and interfaces that do not make users feel like they lost a fight with a vending machine."
    }
  ],
  closing: "I’m building a portfolio that shows both the technical work and the thinking behind it: what I made, why I made it, what problem it solves, and what I learned while wrestling it into shape."
};

export default aboutContent;
