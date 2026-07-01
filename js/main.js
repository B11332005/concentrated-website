/* ============================================================
   main.js — 共用互動：手機選單開關
   ============================================================ */

const navToggle  = document.getElementById('navToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (navToggle && mobileMenu) {
  navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // 點選單連結後自動關閉
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

/* ============================================================
   風味 2x2 輪播：每 2 秒交替顯示兩組風味（呼應原作 GIF 節奏）
   ============================================================ */
const carousel = document.getElementById('flavorCarousel');
if (carousel) {
  const sets = carousel.querySelectorAll('.carousel-set');
  const dots = carousel.querySelectorAll('.carousel-dot');
  let current = 0;

  function showSet(index) {
    sets.forEach((set, i) => set.classList.toggle('active', i === index));
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
    current = index;
  }

  let timer = setInterval(() => {
    showSet((current + 1) % sets.length);
  }, 2000);

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      clearInterval(timer);
      showSet(i);
      timer = setInterval(() => {
        showSet((current + 1) % sets.length);
      }, 2000);
    });
  });
}
