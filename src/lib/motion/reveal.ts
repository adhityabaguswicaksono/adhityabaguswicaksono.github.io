export function reveal(node: HTMLElement) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (preference.matches || !('IntersectionObserver' in window)) return;

  // Keep content already visible on first paint available immediately.
  const edgeTrigger = node.hasAttribute('data-reveal-at-edge');
  const triggerLine = () => window.innerHeight * (edgeTrigger ? 1 : 0.9);
  if (node.getBoundingClientRect().top <= triggerLine()) return;
  node.dataset.reveal = 'pending';

  let observer: IntersectionObserver;

  function show() {
    node.dataset.reveal = 'shown';
    observer.disconnect();
    window.removeEventListener('resize', observe);
  }

  function observe() {
    observer?.disconnect();
    const bottomInset = edgeTrigger ? 0 : Math.round(window.innerHeight * 0.1);
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) show();
    }, { rootMargin: `0px 0px -${bottomInset}px 0px` });
    observer.observe(node);
  }

  function handlePreference() {
    if (preference.matches) show();
  }

  observe();
  window.addEventListener('resize', observe);
  node.addEventListener('focusin', show);
  preference.addEventListener('change', handlePreference);
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', observe);
    node.removeEventListener('focusin', show);
    preference.removeEventListener('change', handlePreference);
    delete node.dataset.reveal;
  };
}
