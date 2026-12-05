const panels = { en: document.querySelector('#english'), ko: document.querySelector('#korean') };
const buttons = [...document.querySelectorAll('[data-language]')];

function showLanguage(language) {
  for (const [code, panel] of Object.entries(panels)) {
    panel.hidden = code !== language;
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  document.documentElement.lang = language;
  document.querySelector('.language').setAttribute('aria-label', language === 'ko' ? '언어' : 'Language');
}

for (const button of buttons) {
  button.addEventListener('click', () => showLanguage(button.dataset.language));
}

const linkedLanguage = { '#sample-en': 'en', '#sample-ko': 'ko' }[location.hash];
showLanguage(linkedLanguage ?? (navigator.language.startsWith('ko') ? 'ko' : 'en'));
if (linkedLanguage) document.querySelector(location.hash)?.scrollIntoView();
