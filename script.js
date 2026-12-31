const menu = document.getElementById('menu');
const links = document.getElementById('links');
const q = document.getElementById('q');
const status = document.getElementById('status');
const items = document.querySelectorAll('.item');

function setMenu(open) {
  links.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', () => setMenu(false));

function filter() {
  const term = q.value.trim().toLowerCase();
  let count = 0;
  items.forEach(item => {
    const match = item.textContent.toLowerCase().includes(term);
    item.hidden = !match;
    if (match) count++;
  });
  status.textContent = !term ? '' :
    count ? `${count} result${count === 1 ? '' : 's'} found below.` :
    'No results. Try a subject name or a shorter word.';
}
q.addEventListener('input', filter);
document.getElementById('search').addEventListener('submit', e => {
  e.preventDefault();
  filter();
  const first = document.querySelector('.item:not([hidden])');
  if (q.value.trim() && first) first.scrollIntoView({ block: 'center' });
});

document.getElementById('year').textContent = new Date().getFullYear();
