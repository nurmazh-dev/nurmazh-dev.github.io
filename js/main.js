// Переключатель языка: показывает русскую или английскую версию страницы.
{
  const pages = { ru: document.getElementById('ru'), en: document.getElementById('en') };
  for (const button of document.querySelectorAll('.lang')) {
    button.addEventListener('click', () => {
      const lang = button.lang;
      pages.ru.hidden = lang !== 'ru';
      pages.en.hidden = lang !== 'en';
      document.documentElement.lang = lang;
      scrollTo(0, 0);
      pages[lang].querySelector('.lang').focus();
    });
  }
}
