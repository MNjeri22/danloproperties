const track = document.getElementById('sale-review-track');

if (track) {
  const controls = document.querySelector('.sale-review-controls');
  const previous = controls.querySelector('[data-review-prev]');
  const next = controls.querySelector('[data-review-next]');
  const [firstCard, secondCard] = track.children;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function updateControls() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
  }

  function move(direction) {
    const cardSpacing = secondCard.getBoundingClientRect().left - firstCard.getBoundingClientRect().left;
    track.scrollBy({
      left: direction * cardSpacing,
      behavior: reducedMotion.matches ? 'auto' : 'smooth',
    });
    updateControls();
  }

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', updateControls, {passive: true});
  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  window.addEventListener('resize', updateControls);
  controls.hidden = false;
  updateControls();
}
