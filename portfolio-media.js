document.documentElement.classList.add('js');

const media = {
  'sokur-crm': {
    src: 'assets/projects/sokur-crm.webp',
    alt: 'Повний макет екрана входу SOKUR CRM'
  },
  'cover-energy': {
    src: 'assets/covers/energy-spread.webp',
    alt: 'Повний розворот обкладинки «Природа энергии»'
  },
  'cover-silence': {
    src: 'assets/covers/silence-spread.webp',
    alt: 'Повний розворот обкладинки «Тиша до початку мислення»'
  },
  'cover-mechanism': {
    src: 'assets/covers/mechanism-spread.webp',
    alt: 'Повний розворот обкладинки «Механизм внутреннего мира»'
  }
};

const dialog = document.querySelector('#image-preview');
const dialogImage = dialog?.querySelector('img');

document.querySelectorAll('[data-preview]').forEach((trigger) => {
  trigger.addEventListener('click', (event) => {
    const item = media[trigger.dataset.preview];
    if (!item || !dialog || !dialogImage) return;

    event.preventDefault();
    dialogImage.src = item.src;
    dialogImage.alt = item.alt;
    dialog.showModal();
  });
});

dialog?.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

const revealItems = document.querySelectorAll(
  '.section-heading, .project, .book, .case-intro, .case-gallery figure, .about'
);

revealItems.forEach((item, index) => {
  item.classList.add('reveal');
  item.style.setProperty('--reveal-delay', `${(index % 3) * 90}ms`);
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -5% 0px' });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!reduceMotion.matches) {
  document.querySelectorAll('.book-stage').forEach((stage) => {
    stage.addEventListener('pointermove', (event) => {
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.setProperty('--tilt-x', `${x * 7}deg`);
      stage.style.setProperty('--tilt-y', `${y * -7}deg`);
    });

    stage.addEventListener('pointerleave', () => {
      stage.style.removeProperty('--tilt-x');
      stage.style.removeProperty('--tilt-y');
    });
  });
}
