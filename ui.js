// Inline vector paths keep the editor available offline.
const glyphs={
  studio:'M3 4h6v6H3zM15 14h6v6h-6zM9 7h6q3 0 3 3v4M6 10v5q0 2 2 2h7',
  graph:'M3 3v18h18M6 16l5-7 4 4 6-9',
  open:'M3 7V4h7l2 3h9v3H6L3 20V7m0 13h16l3-10',
  save:'M4 3h13l4 4v14H3V3h1M8 3v7h8V3M7 21v-7h10v7',
  export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  undo:'M9 5 3 11l6 6M3 11h11q7 0 7 8',
  redo:'M15 5l6 6-6 6m6-6H10q-7 0-7 8',
  code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18',
  play:'M6 4 20 12 6 20z',
  moon:'M20.8 14A9 9 0 0 1 10 3a9 9 0 1 0 10.8 11z',
  sun:'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  help:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 0-1 2M12 17v.1',
  connect:'m9 15 6-6m-5 0 4-4a4 4 0 0 1 6 6l-4 4M8 9l-4 4a4 4 0 0 0 6 6l4-4',
  fit:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  arrange:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  plus:'M12 5v14M5 12h14', minus:'M5 12h14',
  check:'M4 12l5 5L20 6',fail:'M5 5l14 14M19 5 5 19',
  checks:'m2 6 2 2 4-5M11 6h10M2 16l2 2 4-5m3 3h10',
  economy:'M3 5a9 3 0 1 0 18 0A9 3 0 1 0 3 5v14a9 3 0 1 0 18 0V5m0 7a9 3 0 1 1-18 0',
  players:'M15 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21v-1a8 5 0 0 1 16 0v1M18 4q6 3 0 7M20 15q3 1 3 5',
  detail:'M4 20V9m5 11V3m5 17v-8m5 8V7',
  tune:'M3 6h8m5 0h5M3 17h4m5 0h9M11 3h5v6h-5zM7 14h5v6H7z',
  upgrade:'M5 12l7-7 7 7M5 19l7-7 7 7',
  offline:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
  combat:'M4 5l8-3 8 3v6q-1 7-8 11-7-4-8-11zM12 6v11',
  market:'M3 21V10l6-4v5l6-5v5l6-5v15zM7 17h2m3 0h2m3 0h1',
  loot:'M2 7l10-5 10 5v10l-10 5-10-5zM2 7l10 5 10-5M12 12v10M7 5l10 5v4',
  prestige:'M3 10a9 9 0 1 1 2 8M3 4v6h6M12 7v10M8 12h8',
  choice:'M12 21v-6L5 8V3m-3 3 3-3 3 3m4 9 7-7V3m-3 3 3-3 3 3',
  progression:'M3 20v-6h6V9h6V4h6v16z',
  remove:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
  alert:'M12 3 2 21h20L12 3zM12 10v4m0 3v.1',
  project:'M3 3h18v18H3zM3 9h18m-12 0v12'
}
function icon(name){
  return '<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24"><path d="'+glyphs[name]+'"/></svg>'
}
function decorate(id,name){
  const b=document.getElementById(id)
  if(b)b.insertAdjacentHTML('afterbegin',icon(name))
}
for(const [id,name] of Object.entries({
  classicMode:'graph',studioMode:'studio',openProject:'open',saveProject:'save',
  engineExport:'export',undo:'undo',redo:'redo',settings:'code',runProject:'play',
  about:'help',agents:'connect',arrange:'arrange',insertFirst:'plus',zoom:'fit',
  zoomIn:'plus',zoomOut:'minus',reportSave:'export',import:'open',export:'export',tune:'tune'
}))decorate(id,name)
for(const b of document.querySelectorAll('[data-view]'))b.insertAdjacentHTML('afterbegin',icon(b.dataset.view))
function setTheme(mode){
  const btn=document.getElementById('theme')
  document.documentElement.dataset.theme=mode
  btn.innerHTML=icon(mode==='dark'?'sun':'moon')
  btn.title='Use '+(mode==='dark'?'light':'dark')+' theme'
  btn.setAttribute('aria-label',btn.title)
  try{localStorage.setItem('balancekit.theme',mode)}catch{}
}
let preferred='light'
try{if(localStorage.getItem('balancekit.theme')==='dark')preferred='dark'}catch{}
setTheme(preferred)
document.getElementById('theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')
