const promotions = document.querySelector('.promotions');
const promotionSlides = [...promotions.querySelectorAll('.promotion-card')];
const promotionTabs = [...promotions.querySelectorAll('.promotion-tab')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const promotionDuration = 8000;

let activePromotion = 0;
let promotionProgress;

function updatePromotionPlayback() {
  if (reducedMotion.matches || document.hidden) {
    promotionProgress.pause();
  } else {
    promotionProgress.play();
  }
}

function showPromotion(index) {
  const slideCount = promotionSlides.length;
  const midpoint = Math.floor(slideCount / 2);
  const distance = (index - activePromotion + slideCount) % slideCount;
  const isAdjacent = distance === 1 || distance === slideCount - 1;
  activePromotion = index;

  promotionSlides.forEach((slide, slideIndex) => {
    const offset = (slideIndex - index + slideCount + midpoint) % slideCount - midpoint;
    const oldOffset = Number(slide.style.getPropertyValue('--slide-offset'));
    // The card on the far side wraps outside the visible carousel.
    slide.toggleAttribute('data-slide-motion', isAdjacent && Math.abs(offset - oldOffset) === 1);
    slide.style.setProperty('--slide-offset', offset);
    slide.inert = slideIndex !== index;
    promotionTabs[slideIndex].setAttribute('aria-pressed', String(slideIndex === index));
  });

  promotionProgress?.cancel();
  promotionProgress = promotionTabs[index].querySelector('.promotion-progress').animate(
    [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
    { duration: promotionDuration, fill: 'forwards' }
  );
  promotionProgress.onfinish = () => showPromotion((index + 1) % slideCount);
  updatePromotionPlayback();
}

promotionTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showPromotion(index));
});

promotions.querySelectorAll('[data-promotion-step]').forEach(button => {
  button.addEventListener('click', () => {
    const slideCount = promotionSlides.length;
    const step = Number(button.dataset.promotionStep);
    showPromotion((activePromotion + step + slideCount) % slideCount);
  });
});

document.addEventListener('visibilitychange', updatePromotionPlayback);
reducedMotion.addEventListener('change', updatePromotionPlayback);

showPromotion(0);
