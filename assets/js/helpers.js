export const hidePreloader = () => {
  const preloader = document.querySelector('[data-preloader]');
  if (!preloader) return;

  setTimeout(() => {
    preloader.classList.add('hidden');
  }, 300);

  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 400);

  setTimeout(() => {
    preloader.remove();
  }, 2000);
};

export const showRules = () => {
  const hero = document.querySelector('[data-hero]');
  const rules = document.querySelector('[data-rules]');
  const rulesButton = document.querySelector('[data-rules-btn]');
  const header = document.querySelector('.header');

  if (!hero && !rulesButton) return;

  const handlerClick = () => {
    hero.classList.add('hidden');
    rules.classList.remove('hidden');
    header.classList.add('hidden');
  };

  rulesButton.addEventListener('click', handlerClick);
};

export const initPopup = () => {
  const popup = document.querySelector('[data-popup]');

  if (!popup) return;

  const showPopup = () => {
    popup.classList.add('active');
  };

  window.showResults = showPopup;
};
