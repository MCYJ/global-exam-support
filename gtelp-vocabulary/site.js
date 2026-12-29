
'use strict';
const find = selector => document.querySelector(selector);
const url = new URL(location.href);
const korean = (url.searchParams.get('lang') || navigator.language).startsWith('ko');
const text = (en, ko) => korean ? ko : en;
const language = text('en','ko');
document.documentElement.lang = language;
const picture = find('.mascot');
if (korean) picture.alt = picture.dataset.ko;
document.querySelectorAll('a[href^="."]').forEach(a => {
  a.href += '?lang=' + language;
});
const change = find('#switch');
change.lang = text('ko','en');
change.addEventListener('click', () => {
  url.searchParams.set('lang', text('ko','en'));
  location.assign(url);
});
if (find('#words')) quiz();

function quiz(){
  const data = JSON.parse(find('#words').textContent);
  const stage = find('#stage');
  const label = row => row[korean ? 2 : 1];
  const progress = find('progress');
  progress.setAttribute('aria-label', text('Round progress','이번 회차 진도'));
  let queue = data.slice(), again = [], current = 0;
  let started, paused = 0, hiddenAt = null, active = false;
  document.addEventListener('visibilitychange', () => {
    if (!active) return;
    if (document.hidden) hiddenAt = performance.now();
    else if (hiddenAt !== null){
      paused += performance.now() - hiddenAt;
      hiddenAt = null;
    }
  });
  function element(tag, content, name=''){
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = content;
    stage.append(node);
    return node;
  }
  function target(tag, content, name){
    const node = element(tag,content,name);
    node.lang = find('#quiz').dataset.lang;
    node.dir = 'auto';
    return node;
  }
  function action(content, fn){
    const b = element('button',content,'main');
    b.onclick = fn;
  }
  function mix(rows) {
    for(let i=rows.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [rows[i],rows[j]] = [rows[j],rows[i]];
    }
    return rows;
  }
  function show(){
    stage.replaceChildren();
    picture.src = 'read.png';
    if (current === queue.length){
      const repeat = again.length > 0;
      if (!repeat) picture.src = 'cheer.png';
      element('h2',repeat ? text('Round complete','한 바퀴 완료') : text('All clear!','모두 익혔어요!'),'word');
      element('p',repeat ? text(again.length + ' to revisit', '다시 볼 단어 ' + again.length + '개')
                 : text('You recalled every word in under 4 seconds.', '모든 단어를 4초 미만에 한 번씩 맞혔어요.'));
      action(repeat ? text('Review these words','남은 단어 다시 풀기') : text('Practise again','처음부터 다시 풀기'),()=>{
        queue = repeat ? again : data.slice();
        current = 0;
        again = [];
        show();
      });
      return;
    }
    const question = queue[current];
    find('#count').textContent = (current+1) + ' / ' + queue.length;
    progress.max = queue.length;
    progress.value = current;
    target('h2',question[0],'word');
    const options = mix([question, ...mix(data.filter(row=>row!==question)).slice(0,2)]);
    options.forEach(row=>{
      const b = element('button',label(row),'option');
      b.onclick = ()=>{
        if (!active) return;
        active = false;
        const elapsed = performance.now() - started - paused;
        const correct = row === question;
        const fast = correct && elapsed < 4000;
        if (!fast) again.push(question);
        else picture.src = 'cheer.png';
        stage.querySelectorAll('button').forEach((button,i)=>{
          button.disabled = true;
          if (options[i]===question) button.classList.add('right');
          else if (button===b) button.classList.add('wrong');
        });
        const status = fast ? text('Correct · Under 4s','정답 · 4초 미만')
          : correct ? text('Correct · Review next round','정답 · 다음 회차에 복습')
          : text('Review next round','다음 회차에 복습');
        element('div',status+' · '+label(question)).id = 'feedback';
        target('p',question[3]);
        progress.value = ++current;
        action(current === queue.length ? text('Finish round','결과 보기') : text('Next word','다음 단어'),show);
      };
    });
    paused = 0; hiddenAt = null;
    started = performance.now();
    active = true;
  }
  find('#count').textContent = text(data.length + ' words', data.length + '개 단어');
  find('#start').onclick = show;
}
