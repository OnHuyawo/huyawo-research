'use strict';
(() => {
  const root = document.documentElement;
  const key = 'huyawo-research-theme';
  let mode = 'dark';
  try { if (localStorage.getItem(key) === 'light') mode = 'light'; } catch {}
  root.dataset.theme = mode;
  const labels = {
    en:['Light theme','Dark theme'],pt:['Tema claro','Tema escuro'],hi:['हल्की थीम','गहरी थीम'],
    es:['Tema claro','Tema oscuro'],it:['Tema chiaro','Tema scuro'],fr:['Thème clair','Thème sombre'],
    de:['Helles Design','Dunkles Design'],el:['Ανοιχτό θέμα','Σκούρο θέμα'],tr:['Açık tema','Koyu tema'],
    fa:['پوستهٔ روشن','پوستهٔ تیره'],ar:['الوضع الفاتح','الوضع الداكن'],ru:['Светлая тема','Тёмная тема'],
    uk:['Світла тема','Темна тема'],zh:['浅色主题','深色主题'],ja:['ライトテーマ','ダークテーマ'],ko:['라이트 테마','다크 테마']
  };
  const makeIcon = () => {
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),circle=document.createElementNS(ns,'circle'),half=document.createElementNS(ns,'path');
    svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true');
    circle.setAttribute('cx','12'); circle.setAttribute('cy','12'); circle.setAttribute('r','8.25');
    half.setAttribute('d','M12 3.75a8.25 8.25 0 0 1 0 16.5Z');half.setAttribute('fill','currentColor');half.setAttribute('stroke','none');
    svg.append(circle,half); return svg;
  };
  document.addEventListener('DOMContentLoaded', () => {
    const host = document.querySelector('[data-theme-switcher]') || document.querySelector('.controls');
    if (!host) return;
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'icon-button theme-control';
    control.id = 'theme-control';
    control.append(makeIcon());
    const paint = () => {
      const words=labels[root.lang.toLowerCase().split('-')[0]] || labels.en;
      const target=mode==='dark'?0:1;
      document.querySelector('meta[name="theme-color"]')?.setAttribute("content",mode==='dark'?'#000000':'#ffffff');
      control.title=words[target];
      control.dataset.mode=mode;
      control.setAttribute('aria-label',words[target]);
    };
    control.addEventListener('click', () => {
      mode=mode==='dark'?'light':'dark';
      root.dataset.theme=mode;
      try {localStorage.setItem(key,mode);}catch{}
      paint();
    });
    if(host.matches('.controls')) host.prepend(control); else host.replaceChildren(control);
    new MutationObserver(paint).observe(root,{attributes:true,attributeFilter:['lang']});
    paint();
  });
})();
