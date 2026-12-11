async function loadSortedArrivals(list) {
  const slider = list.closest('slider-component');
  const limit = Number(list.dataset.arrivalsLimit);

  try {
    const response = await fetch(list.dataset.arrivalsFeed);
    if (!response.ok) return;

    const markup = (await response.text()).replaceAll('featurium-arrivals-feed', list.dataset.arrivalsSection);
    const content = new DOMParser().parseFromString(markup, 'text/html');
    const results = content.querySelector('[data-arrivals-results]');
    if (!results || !list.isConnected || list.contains(document.activeElement)) return;

    const cards = Array.from(results.children).slice(0, limit);
    if (cards.length !== list.children.length) return;

    list.replaceChildren(...cards);
    slider?.resetPages?.();
  } catch {
    // Keep the server-rendered products when the sorted collection is unavailable.
  }
}

function observeSortedArrivals(root) {
  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;

        observer.unobserve(entry.target);
        loadSortedArrivals(entry.target);
      }
    },
    { rootMargin: '500px' }
  );

  root.querySelectorAll('[data-arrivals-feed]').forEach((list) => observer.observe(list));
}

observeSortedArrivals(document);
document.addEventListener('shopify:section:load', (event) => observeSortedArrivals(event.target));
