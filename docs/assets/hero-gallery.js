(() => {
  const main = document.getElementById('hero-main-image');
  if (!main) return;

  const images = {
    landscape: {
      src: main.getAttribute('src'),
      srcset: main.srcset,
      alt: main.alt,
      width: main.width,
      height: main.height,
      position: 'center'
    },
    visit: {
      src: 'assets/danlo-site-visit.webp',
      srcset: 'assets/responsive/danlo-site-visit-480.webp 480w, assets/responsive/danlo-site-visit-800.webp 800w, assets/responsive/danlo-site-visit-1200.webp 1200w, assets/danlo-site-visit.webp 1672w',
      alt: 'A guide showing three prospective buyers around open land in Kenya',
      width: 1672,
      height: 941,
      position: '20% center'
    }
  };

  const buttons = [...document.querySelectorAll('[data-hero-image]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const image = images[button.dataset.heroImage];
    if (!image) return;

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && main.animate) {
      main.animate([{opacity: .35}, {opacity: 1}], {duration: 650, easing: 'ease-out'});
    }
    main.srcset = image.srcset;
    main.src = image.src;
    main.alt = image.alt;
    main.width = image.width;
    main.height = image.height;
    main.style.objectPosition = image.position;
    buttons.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
  }));
})();
