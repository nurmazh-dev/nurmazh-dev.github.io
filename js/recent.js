// Блок «Недавно просмотренные»: запоминает последние открытые ссылки на проекты.
// Список хранится только в браузере посетителя (localStorage) и никуда не отправляется.
{
  const LIST_KEY = 'recent-items';
  const OFF_KEY = 'recent-off';
  const LIMIT = 3;

  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(LIST_KEY));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };
  const isOff = () => {
    try { return localStorage.getItem(OFF_KEY) === '1'; } catch { return true; }
  };

  const remember = (id) => {
    if (isOff()) return;
    const items = [id, ...read().filter((other) => other !== id)].slice(0, LIMIT);
    try { localStorage.setItem(LIST_KEY, JSON.stringify(items)); } catch { /* хранилище недоступно */ }
  };

  const render = () => {
    const off = isOff();
    const items = off ? [] : read();
    for (const block of document.querySelectorAll('.recent')) {
      const page = block.closest('[lang]');
      const list = block.querySelector('ul');
      list.replaceChildren();
      for (const id of items) {
        const source = [...page.querySelectorAll('[data-item]')].find((a) => a.dataset.item === id);
        if (!source) continue;
        const link = document.createElement('a');
        link.href = source.href;
        link.textContent = source.dataset.label;
        const row = document.createElement('li');
        row.append(link);
        list.append(row);
      }
      block.querySelector('.recent-on').hidden = off;
      block.querySelector('.recent-off').hidden = !off;
      block.hidden = !off && list.children.length === 0;
    }
  };

  for (const link of document.querySelectorAll('[data-item]')) {
    const save = () => { remember(link.dataset.item); render(); };
    link.addEventListener('click', save);
    link.addEventListener('auxclick', (event) => { if (event.button === 1) save(); });
  }

  for (const button of document.querySelectorAll('[data-recent]')) {
    button.addEventListener('click', () => {
      try {
        if (button.dataset.recent !== 'on') localStorage.removeItem(LIST_KEY);
        if (button.dataset.recent === 'off') localStorage.setItem(OFF_KEY, '1');
        if (button.dataset.recent === 'on') localStorage.removeItem(OFF_KEY);
      } catch { /* хранилище недоступно */ }
      render();
    });
  }

  addEventListener('pageshow', render);
}
