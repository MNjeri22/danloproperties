async function loadLandSlides(catalogueUrl) {
  const statusesUrl = new URL('assets/listing-statuses.json', document.baseURI);
  const [catalogueResponse, statusesResponse] = await Promise.all([
    fetch(catalogueUrl),
    fetch(statusesUrl, {cache: 'no-cache'}),
  ]);
  if (!catalogueResponse.ok || !statusesResponse.ok) return [];

  const [catalogueHtml, statuses] = await Promise.all([
    catalogueResponse.text(),
    statusesResponse.json(),
  ]);
  const catalogue = new DOMParser().parseFromString(catalogueHtml, 'text/html');
  const catalogueImages = new Map(
    [...catalogue.querySelectorAll('.catalogue-grid .land-card[data-land]')].map(card => {
      const photo = card.querySelector('.land-card-cover img');
      return [card.dataset.land, photo];
    }),
  );

  return landInventory.flatMap(property => {
    const photo = catalogueImages.get(property.id);
    const source = photo?.getAttribute('src');
    if (!source || statuses?.[property.url] === 'sold-out') return [];
    return [{property, source, alt: photo.alt}];
  });
}

function shuffleLandSlides(slides) {
  for (let index = slides.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [slides[index], slides[randomIndex]] = [slides[randomIndex], slides[index]];
  }
}

async function startLandSlideshow() {
  const carousel = document.getElementById('land-slideshow');
  const catalogue = document.querySelector('#featured-land .featured-bottom a');
  if (!carousel || !catalogue) return;

  const slides = await loadLandSlides(catalogue.href).catch(() => []);
  if (!slides.length) return;
  shuffleLandSlides(slides);

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const slide = carousel.querySelector('.land-slide');
  const photo = slide.querySelector('img');
  const area = slide.querySelector('[data-slide-area]');
  const title = slide.querySelector('[data-slide-title]');
  const size = slide.querySelector('[data-slide-size]');
  const link = slide.querySelector('[data-slide-link]');
  const controls = carousel.querySelector('.land-slideshow-controls');
  const count = carousel.querySelector('[data-slide-count]');
  const playback = carousel.querySelector('[data-slide-playback]');
  let index = 0;
  let playing = !motion.matches;
  let inView = !('IntersectionObserver' in window);
  let hovering = false;
  let timer;

  function renderSlide(step = 0) {
    index = (index + step + slides.length) % slides.length;
    const {property, source, alt} = slides[index];
    photo.src = source;
    photo.alt = alt;
    area.textContent = property.area;
    title.textContent = property.title;
    size.textContent = landSize(property);
    link.href = property.url;
    count.textContent = (index + 1) + ' of ' + slides.length;
    if (step && !motion.matches) {
      photo.getAnimations().forEach(animation => animation.cancel());
      photo.animate([{opacity: .4}, {opacity: 1}], {duration: 450, easing: 'ease-out'});
    }
  }

  function updatePlayback() {
    clearInterval(timer);
    playback.textContent = playing ? 'Pause' : 'Play';
    slide.setAttribute('aria-live', playing ? 'off' : 'polite');
    if (playing && inView && !hovering && !document.hidden && slides.length > 1) {
      timer = setInterval(() => renderSlide(1), 6500);
    }
  }

  function pause() {
    playing = false;
    updatePlayback();
  }

  for (const [selector, step] of [['[data-slide-prev]', -1], ['[data-slide-next]', 1]]) {
    carousel.querySelector(selector).addEventListener('click', () => {
      pause();
      renderSlide(step);
    });
  }
  playback.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
  });
  carousel.addEventListener('focusin', event => {
    if (event.target !== playback) pause();
  });
  carousel.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') {
      hovering = true;
      updatePlayback();
    }
  });
  carousel.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') {
      hovering = false;
      updatePlayback();
    }
  });
  document.addEventListener('visibilitychange', updatePlayback);
  motion.addEventListener('change', event => { if (event.matches) pause(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      updatePlayback();
    }).observe(carousel);
  }

  renderSlide();
  controls.hidden = slides.length < 2;
  carousel.hidden = false;
  updatePlayback();
}

startLandSlideshow();
