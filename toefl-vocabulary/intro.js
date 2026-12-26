const panels = { en: document.querySelector('#english'), ko: document.querySelector('#korean') };
const buttons = [...document.querySelectorAll('[data-language]')];

function showLanguage(language) {
  const name = language === 'ko' ? '4초 단어: TOEFL® 시험 대비' : '4s Words for the TOEFL® Test';
  document.querySelector('.brand span').textContent = name;
  document.title = name;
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
