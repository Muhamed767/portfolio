'use strict';

const $ = selector => document.querySelector(selector);
const projects = {
  black: {
    url: 'https://muhamed767.github.io/black-auto/',
    need: 'Перед визитом в детейлинг клиенту важно понять, сколько будет стоить уход за его автомобилем.',
    solution: 'Собрал услуги по категориям и добавил калькулятор. Автовладелец выбирает нужные работы, видит предварительную стоимость и может отправить расчёт в Telegram.'
  },
  monolit: {
    url: 'https://monolit-kbr-02.bziksievmuhamed.chatgpt.site',
    need: 'Владельцу квартиры трудно оценить бюджет ремонта и понять, что входит в каждое предложение.',
    solution: 'Разместил примеры работ рядом с тарифами. Можно указать площадь, рассчитать примерную смету и оставить заявку на замер.'
  },
  tech: {
    url: 'https://techstore-kbr-07.bziksievmuhamed.chatgpt.site',
    need: 'Покупателям сложно сравнивать похожие модели и подбирать комплектующие для своего компьютера.',
    solution: 'Добавил поиск по каталогу, сравнение характеристик и конфигуратор ПК. Товары можно сохранить в избранное или сразу положить в корзину.'
  }
};

const menu = $('#nav');
const toggle = $('.burger');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  menu.classList.toggle('shown', open);
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('shown')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('shown')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin',event => {
  if (!event.target.closest('.header')) setMenu(false);
});
matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));

const views = document.querySelectorAll('[data-view]');
views.forEach(button => button.addEventListener('click', () => {
  views.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  $('.projects').classList.toggle('as-list',button.dataset.view === 'list');
}));

const cards = [...document.querySelectorAll('.project')];
const modal = $('#case');
const zoom = $('#zoom');
const shot = $('.big-shot img');
let active = 0;
function showProject(index) {
  active = index;
  const card = cards[index];
  const info = projects[card.dataset.id];
  const cover = card.querySelector('img');
  $('#case-name').textContent = card.querySelector('strong').textContent;
  $('#case-type').textContent = card.querySelector('.project-label span').textContent;
  $('#problem').textContent = info.need;
  $('#solution').textContent = info.solution;
  $('#open-demo').href = info.url;
  shot.src = cover.src;
  shot.alt = cover.alt;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal.querySelector('.close').focus({ preventScroll: true });
}
cards.forEach((card, index) => {
  card.querySelector('button').addEventListener('click', () => showProject(index));
});
$('.next-case').addEventListener('click', () => showProject((active + 1) % cards.length));
$('.big-shot').addEventListener('click', () => {
  const full = $('.zoom-scroll img');
  full.src = shot.src;
  full.alt = shot.alt;
  zoom.showModal();
  $('.zoom-scroll').scrollTo(0,0);
});
$('.zoom-scroll').addEventListener('click', () => zoom.close());
[modal,zoom].forEach(box => {
  box.querySelector('.close').addEventListener('click', () => box.close());
  box.addEventListener('click',event => {
    if (event.target === box) box.close();
  });
});

let copyTimeout;
$('#copy').addEventListener('click', async () => {
  const text = $('#copy span').textContent;
  const status = $('.copy-status');
  clearTimeout(copyTimeout);
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = 'Ник скопирован';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#copy span'));
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = 'Скопируйте выделенный ник';
  }
  copyTimeout = setTimeout(() => { status.textContent = ''; },3000);
});

const hero = $('.intro');
const sculpture = $('.art');
const motion = matchMedia('(prefers-reduced-motion:no-preference) and (hover:hover) and (min-width:761px)');
function moveArt(x,y) {
  sculpture.style.setProperty('--x', (x * 9) + 'px');
  sculpture.style.setProperty('--y', (y * 6) + 'px');
  sculpture.style.setProperty('--angle', (x * 2.4) + 'deg');
}
hero.addEventListener('pointermove', ({clientX,clientY}) => {
  if (!motion.matches) return;
  const box = hero.getBoundingClientRect();
  moveArt((clientX - box.left) * 2 / box.width - 1, (clientY - box.top) * 2 / box.height - 1);
});
hero.addEventListener('pointerleave', () => moveArt(0,0));
motion.addEventListener('change', () => moveArt(0,0));

