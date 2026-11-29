const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -10% 0px" },
);

export function reveal(element: Element | null) {
  if (!element) return;
  element.setAttribute("data-reveal", "");
  observer.observe(element);
  return () => observer.unobserve(element);
}
