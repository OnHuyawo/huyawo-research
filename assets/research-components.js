'use strict';
(() => {
  const root = document.getElementById('article-components');
  const text = (x, max=400) => typeof x === 'string' && x.length > 0 && x.length <= max;
  const el = (tag, value, cls) => {const n=document.createElement(tag);if(value!==undefined)n.textContent=value;if(cls)n.className=cls;return n;};
  let locale='en';
  try{locale=new URL(location.href).searchParams.get('lang')||localStorage.getItem('huyawo-research-locale')||'en';}catch{}
  const controlsByLocale={
    en:['Scenario','Sort largest first','View data table'],pt:['Cenário','Ordenar do maior para o menor','Ver tabela de dados'],
    es:['Escenario','Ordenar de mayor a menor','Ver tabla de datos'],it:['Scenario','Ordina dal più grande','Visualizza tabella dei dati'],
    fr:['Scénario','Trier du plus grand au plus petit','Voir le tableau des données'],de:['Szenario','Absteigend sortieren','Datentabelle anzeigen'],
    el:['Σενάριο','Ταξινόμηση κατά φθίνουσα σειρά','Προβολή πίνακα δεδομένων'],tr:['Senaryo','Büyükten küçüğe sırala','Veri tablosunu göster'],
    fa:['سناریو','مرتب‌سازی از بزرگ به کوچک','نمایش جدول داده‌ها'],ar:['السيناريو','الترتيب من الأكبر إلى الأصغر','عرض جدول البيانات'],
    ru:['Сценарий','Сортировать по убыванию','Показать таблицу данных'],uk:['Сценарій','Сортувати за спаданням','Показати таблицю даних'],
    zh:['场景','按数值从高到低排序','查看数据表'],ja:['シナリオ','値の大きい順に並べ替え','データ表を表示'],
    ko:['시나리오','큰 값부터 정렬','데이터 표 보기'],hi:['परिदृश्य','बड़े से छोटे क्रम में लगाएँ','डेटा तालिका देखें']
  };
  const defaults=Object.hasOwn(controlsByLocale,locale)?controlsByLocale[locale]:controlsByLocale.en;
  const copy=document.getElementById('article-copy');
  if(copy && navigator.clipboard && window.isSecureContext){
    copy.hidden=false;
    copy.addEventListener('click',async()=>{ try { const url=document.querySelector('link[rel="canonical"]').href;await navigator.clipboard.writeText(url);document.getElementById('copy-status').textContent=copy.dataset.success || 'Article link copied'; } catch {document.getElementById('copy-status').textContent=copy.dataset.failure || 'Could not copy the article link';} });
  }
  if(!root)return;
  let configs;
  try{configs=JSON.parse(root.textContent);}catch{return;}
  if(!Array.isArray(configs)||configs.length>20)return;
  for(const c of configs){
    if(!c||typeof c!=='object'||c.version!==1||!text(c.id,64)||!/^[a-z][a-z0-9-]*$/.test(c.id)||!text(c.title,150))continue;
    const host=document.getElementById(c.id);
    if(!host?.classList.contains('research-module'))continue;
    const heading=el('h3',c.title);
    if(c.type==='cards'){
      if(!Array.isArray(c.items)||!c.items.length||c.items.length>12||
        c.items.some(x=>!x||!text(x.title,90)||!text(x.summary,150)||!text(x.detail)))continue;
      const cards=el('div',undefined,'research-card-grid');
      for(const x of c.items){
        const detail=el('details');
        detail.append(el('summary',x.title),el('p',x.summary),el('p',x.detail));
        cards.append(detail);
      }
      host.replaceChildren(heading,cards);
    }
    if(c.type==='bar'){
      if(!text(c.description,600)||!text(c.unit,60)||!Number.isFinite(c.max)||c.max<=0||
        !Array.isArray(c.points)||!c.points.length||c.points.length>30||
        c.points.some(x=>!x||!text(x.label,100)||!Number.isFinite(x.value)||x.value<0||x.value>c.max))continue;
      const chart=el('div',undefined,'chart-series');
      const table=el('table'), header=el('thead'), headerRow=el('tr'), values=el('tbody');
      const c0=el('th',c.labelHeading && text(c.labelHeading,80)?c.labelHeading:defaults[0]), c1=el('th',c.unit); c0.scope=c1.scope='col';
      headerRow.append(c0,c1);header.append(headerRow);table.append(el('caption',c.title),header,values);
      chart.setAttribute('aria-hidden','true');
      const draw = points => {
        chart.replaceChildren();values.replaceChildren();
        for(const x of points){
          const row=el('div',undefined,'chart-row'), track=el('div',undefined,'chart-track'), fill=el('span',undefined,'chart-bar');
          fill.style.setProperty('--bar-width',(100*x.value/c.max)+'%');track.append(fill);
          row.append(el('span',x.label),track,el('span',String(x.value),'chart-amount'));chart.append(row);
          const tr=el('tr'), label=el('th',x.label);label.scope='row';tr.append(label,el('td',String(x.value)));values.append(tr);
        }
      };
      draw(c.points);
      const controls=el('div',undefined,'chart-controls'), order=el('button',text(c.sortLabel,80)?c.sortLabel:defaults[1]);
      order.type='button';order.setAttribute('aria-pressed','false');controls.append(order);
      order.addEventListener('click',()=>{
        const sorted=order.getAttribute('aria-pressed')!=='true';
        order.setAttribute('aria-pressed',String(sorted));
        draw(sorted?[...c.points].sort((a,b)=>b.value-a.value):c.points);
      });
      const data=el('details');data.append(el('summary',c.tableLabel && text(c.tableLabel,80)?c.tableLabel:defaults[2]),table);
      host.replaceChildren(heading,el('p',c.description),controls,chart,data);
    }
  }
})();
