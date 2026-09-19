export function slide(id: string) {
  const element = document.getElementById(id);
  if (!element) return;

  const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
  window.scrollTo({ top: elementTop - 0.05 * window.innerHeight });
}
