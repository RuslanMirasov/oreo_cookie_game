import { hidePreloader, showRules, initPopup } from './helpers.js';

showRules();
initPopup();

setTimeout(() => {
  hidePreloader();
}, 300);
