'use strict';

const PASS_HASH = '66c469b96b8dc3fe32e588f18d2541d660bd78a95cb2bb4badbe98d541911ae8';
const unlockKey = 'hamez-flashcards-unlocked';
const byId = id => document.getElementById(id);
const heading = document.querySelector('h1');
const tiles = byId('tiles');
const card = byId('card');
let catalog = [];
let course;
let original = [];
let order = [];
let index = 0;
let reversed = false;

function stored(key) {
  try { return sessionStorage.getItem(key); } catch { return null; }
}

function refreshTheme() {
  const mode = stored('hamez-portfolio-theme-v2');
  const hour = new Date().getHours();
  document.documentElement.dataset.theme = ['day', 'night'].includes(mode)
    ? mode : (hour >= 7 && hour < 19 ? 'day' : 'night');
}
refreshTheme();
setInterval(refreshTheme, 1000);
window.addEventListener('pageshow', refreshTheme);

async function readData(file) {
  const response = await fetch('data/' + file);
  if (!response.ok) throw new Error('Unavailable data');
  return response.json();
}

async function loadCourses() {
  byId('gate').hidden = true;
  showCourses();
  let entries;
  try { entries = (await readData('courses.json')).courses; } catch { return; }
  catalog = (await Promise.all(entries.map(async entry => {
    try {
      const data = await readData(entry.file);
      if (data.lessons?.length) return { ...entry, lessons: data.lessons };
    } catch {}
    return null;
  }))).filter(Boolean);
  showCourses();
}

byId('gate').onsubmit = async event => {
  event.preventDefault();
  const field = byId('password');
  const bytes = new TextEncoder().encode(field.value);
  field.value = '';
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
  if (Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('') !== PASS_HASH) {
    byId('message').textContent = 'Wrong password';
    field.focus();
    return;
  }
  try { sessionStorage.setItem(unlockKey, '1'); } catch {}
  await loadCourses();
};

function page(title, level) {
  heading.textContent = title;
  heading.focus();
  tiles.replaceChildren();
  byId('courses').hidden = level === 'list';
  byId('course').hidden = level !== 'deck';
  byId('deck').hidden = level !== 'deck';
}

function tile(title, open, count) {
  const button = document.createElement('button');
  button.className = 'tile';
  button.textContent = title;
  if (count !== undefined) {
    const label = document.createElement('small');
    label.textContent = count + (count === 1 ? ' card' : ' cards');
    button.append(label);
    button.disabled = count === 0;
  }
  button.onclick = open;
  tiles.append(button);
}

function showCourses() {
  page('Courses', 'list');
  for (const item of catalog) tile(item.title, () => showCourse(item));
}

function showCourse(item) {
  course = item;
  page(course.title, 'course');
  byId('course').textContent = course.title;
  const main = course.lessons.flatMap(lesson => lesson.cards.filter(item => item.main === true));
  deckTile('Main deck', main);
  for (const lesson of course.lessons) deckTile(lesson.title, lesson.cards);
}

function deckTile(title, cards) {
  tile(title, () => {
    original = cards;
    order = cards.slice();
    index = 0;
    page(title, 'deck');
    byId('shuffle').setAttribute('aria-pressed', 'false');
    displayFront();
  }, cards.length);
}

function render() {
  const item = order[index];
  byId('side').textContent = reversed ? 'Back' : 'Front';
  byId('position').textContent = (index + 1) + ' / ' + order.length;
  card.replaceChildren();
  const shortcut = item.front.startsWith('Shortcut:');
  if (shortcut) {
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = 'Shortcut';
    card.append(tag);
  }
  const parts = reversed ? item.back.split(' | ') : [item.front.replace(/^Shortcut:\s*/, '')];
  parts.forEach((part, i) => {
    const line = document.createElement(i ? 'small' : 'span');
    line.textContent = part;
    card.append(line);
  });
}

function displayFront() {
  reversed = false;
  card.classList.remove('flip');
  render();
}

function flip() {
  reversed = !reversed;
  render();
  card.classList.remove('flip');
  void card.offsetWidth;
  card.classList.add('flip');
}

function move(step) {
  index = (index + step + order.length) % order.length;
  displayFront();
}

byId('courses').onclick = showCourses;
byId('course').onclick = () => showCourse(course);
byId('next').onclick = () => move(1);
byId('prev').onclick = () => move(-1);
byId('shuffle').onclick = event => {
  const shuffled = event.currentTarget.getAttribute('aria-pressed') === 'true';
  const previous = order[index];
  order = original.slice();
  if (!shuffled) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.length > 1 && order[0] === previous) [order[0], order[1]] = [order[1], order[0]];
  }
  index = 0;
  event.currentTarget.setAttribute('aria-pressed', String(!shuffled));
  displayFront();
};

let touchStart;
let swiped = false;
card.addEventListener('pointerdown', event => {
  swiped = false;
  if (event.pointerType === 'touch') touchStart = event.clientX;
});
card.addEventListener('pointercancel', () => { touchStart = undefined; });
card.addEventListener('pointerup', event => {
  if (touchStart === undefined) return;
  const delta = event.clientX - touchStart;
  touchStart = undefined;
  if (Math.abs(delta) < 40) return;
  swiped = true;
  move(delta < 0 ? 1 : -1);
});
card.onclick = event => {
  if (!swiped || event.detail === 0) flip();
  swiped = false;
};
document.addEventListener('keydown', event => {
  if (byId('deck').hidden || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  } else if (event.code === 'Space' && !event.target.closest('a, button')) {
    event.preventDefault();
    if (!event.repeat) flip();
  }
});

if (stored(unlockKey) === '1') loadCourses();
