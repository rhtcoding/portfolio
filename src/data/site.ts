/**
 * Central place for identity + contact links.
 * Update these values as profiles/resume change.
 */
export const site = {
  name: "Rohit Aromal",
  role: "Computer Science @ King's College London",
  email: "rohit@aromal.net",
  links: {
    github: "https://github.com/rhtcoding",
    linkedin: "https://www.linkedin.com/in/rohit-aromal",
    resume: "/resume.pdf",
  },
  nav: [
    { label: "Story", href: "/#story" },
    { label: "Work", href: "/#work" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" },
  ],
} as const;
