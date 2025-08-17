
/* common.js - shared utilities for multi-page FinBank demo */
// Load embedded JSON file (synchronous using fetch but no server is required because file is local)
// We will use fetch to get common-data.json; if opened via file:// some browsers block fetch.
// If you plan to open directly, use a local static server (recommended) or let me inline the data.

async function loadCommonData(){
  try{
    const resp = await fetch('common-data.json');
    window.FIN = await resp.json();
  }catch(e){
    console.error('Failed loading common-data.json', e);
    window.FIN = { transactions: [], payees: [], accounts: [], cards: [], scheduled: [], payments: [] };
  }
}

// helpers
const $ = (s,el=document)=> el.querySelector(s);
const $$ = (s,el=document)=> Array.from(el.querySelectorAll(s));
const fmt = n => Number(n).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2});

// small UI helpers used across pages
function setupSidebar(){
  const links = $$('.nav a');
  links.forEach(a=> a.addEventListener('click', ()=>{
    links.forEach(l=> l.classList.remove('active'));
    a.classList.add('active');
  }));
  const ham = document.getElementById('hamburger');
  if(ham) ham.addEventListener('click', ()=> document.getElementById('sidebar').classList.toggle('open'));
  // close sidebar on small screen when clicking a link
  links.forEach(a=> a.addEventListener('click', ()=> { if(window.innerWidth<1100) document.getElementById('sidebar').classList.remove('open'); }));
}

function initChart(ctx, type, data, options){
  if(!ctx) return null;
  return new Chart(ctx, { type, data, options });
}

// CSV export utility
function exportCSV(rows, filename){
  const csv = rows.map(r=> r.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
}

export { loadCommonData, $, $$, fmt, setupSidebar, initChart, exportCSV };
