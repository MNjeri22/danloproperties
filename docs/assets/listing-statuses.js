(async () => {
  const cards = document.querySelectorAll('.land-card');
  const detailCover = document.querySelector('.property-visual');
  if (!cards.length && !detailCover) return;

  const labels = new Map([
    ['new', 'New'],
    ['sold-out', 'Sold Out'],
    ['offer', 'Offer'],
  ]);

  let statuses;
  try {
    const response = await fetch('assets/listing-statuses.json', { cache: 'no-cache' });
    if (!response.ok) return;
    statuses = await response.json();
    if (!statuses || typeof statuses !== 'object' || Array.isArray(statuses)) return;
  } catch {
    return;
  }

  function addRibbon(cover, pathname) {
    const filename = pathname.split('/').pop();
    const status = statuses[filename];
    const label = labels.get(status);
    if (!cover || !label) return;

    const ribbon = document.createElement('span');
    ribbon.className = 'listing-status';
    ribbon.dataset.status = status;
    ribbon.textContent = label;
    cover.prepend(ribbon);
  }

  for (const card of cards) {
    const link = card.querySelector('a.land-link');
    if (link) addRibbon(card.querySelector('.land-card-cover'), new URL(link.href).pathname);
  }

  addRibbon(detailCover, location.pathname);
})();
