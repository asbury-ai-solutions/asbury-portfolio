const filters = document.querySelector('.filters');
const buttons = filters.querySelectorAll('button');
const projects = document.querySelectorAll('.project-list details');
const count = document.querySelector('#result-count');

filters.addEventListener('click', event => {
  const selected = event.target.closest('button');
  if (!selected) return;

  let visible = 0;
  for (const project of projects) {
    project.hidden = selected.dataset.filter !== 'all' && project.dataset.field !== selected.dataset.filter;
    if (!project.hidden) visible++;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  count.textContent = visible + (visible === 1 ? ' project shown' : ' projects shown');
});

filters.hidden = false;
