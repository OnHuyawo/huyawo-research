'use strict';
const $ = id => document.getElementById(id);
const toggle = $('search-toggle'), panel = $('search-panel'), input = $('search-input'), filter = $('topic-filter'), entries = document.querySelectorAll('.result[data-tags]');
function searchPanel(open) {
  toggle.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
  if (open) input.focus();
}
function filterArticles() {
  const query = input.value.normalize('NFD').replace(/\p{Diacritic}/gu, '').trim().toLocaleLowerCase();
  let count = 0;
  for (const entry of entries) {
    const tags = entry.dataset.tags.split(' ');
    const allowed = filter.value === 'all' || tags.includes(filter.value);
    const content = (entry.textContent + ' ' + entry.dataset.tags).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase();
    const matches = allowed && content.includes(query);
    entry.hidden = !matches;
    if (matches) count++;
  }
  $('empty').hidden = count > 0;
  $('result-status').textContent = count + (count === 1 ? ' demo article found' : ' demo articles found');
}
toggle.addEventListener('click', () => searchPanel(panel.hidden));
panel.addEventListener('keydown', event => { if (event.key === 'Escape') { searchPanel(false); toggle.focus(); } });
$('search-form').addEventListener('submit', event => {event.preventDefault(); filterArticles(); $('articles').scrollIntoView();});
filter.addEventListener('change', filterArticles);
$('clear-filters').addEventListener('click', () => {filter.value='all';input.value='';filterArticles();filter.focus();});
for (const card of document.querySelectorAll('[data-topic]')) card.addEventListener('click', () => {
  filter.value=card.dataset.topic;input.value='';filterArticles();$('articles').scrollIntoView();filter.focus({preventScroll:true});
});
for (const link of document.querySelectorAll('.mobile-nav a')) link.addEventListener('click', () => link.closest('details').open=false);
