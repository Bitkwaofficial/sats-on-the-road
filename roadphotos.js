(()=>{
const root=document.querySelector('#roadphotos'),strip=root.querySelector('.rp-strip'),frames=[...strip.children],modal=root.querySelector('dialog'),pad=i=>String(i).padStart(2,'0');
let current=0;
const localize=(en,fr)=>document.documentElement.lang==='fr'?fr:en;
function step(){return frames[1].offsetLeft-frames[0].offsetLeft}
function move(by){const max=strip.scrollWidth-strip.clientWidth;let target=strip.scrollLeft+by*step();if(by===1&&strip.scrollLeft>=max-2)target=0;if(by===-1&&strip.scrollLeft<2)target=max;strip.scrollLeft=target}
function progress(){let start=Math.round(strip.scrollLeft/step()),end=Math.min(frames.length,start+Math.round(strip.clientWidth/step()));root.querySelector('output').textContent=pad(start+1)+(end>start+1?'–'+pad(end):'')+' / '+pad(frames.length);root.querySelector('.rp-meter i').style.width=end/frames.length*100+'%'}
function show(i){current=(i+frames.length)%frames.length;let fr=frames[current],im=modal.querySelector('img');im.src=fr.querySelector('img').src;modal.querySelector(".rp-alt").hidden=current!==0;modal.querySelector(".rp-alt").textContent=localize('Other shot','Autre prise');im.alt=fr.querySelector('strong').textContent;modal.querySelector('small').textContent=fr.querySelector('.rp-place').textContent+'   /   '+pad(current+1)+' / '+pad(frames.length);modal.querySelector('h3').textContent=im.alt;modal.querySelector('p').textContent=fr.querySelector('.rp-story').textContent;if(!modal.open)modal.showModal()}
frames.forEach((fr,i)=>fr.onclick=()=>show(i));
root.querySelectorAll('.rp-row button').forEach((b,i)=>b.onclick=()=>move(i?1:-1));
modal.querySelectorAll('.rp-controls button').forEach((b,i)=>b.onclick=()=>show(current+(i?1:-1)));
modal.querySelector('.rp-close').onclick=()=>modal.close();
modal.querySelector('.rp-alt').onclick=e=>{let img=modal.querySelector('img'),swap=img.src.endsWith('road-3.webp');img.src=swap?'/assets/road-2.webp':'/assets/road-3.webp';e.target.textContent=swap?localize('First shot','Première prise'):localize('Other shot','Autre prise')};
modal.onclick=e=>{if(e.target===modal)modal.close()};
root.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;e.preventDefault();let by=e.key==='ArrowRight'?1:-1;if(modal.open)show(current+by);else if(frames.includes(e.target))frames[(frames.indexOf(e.target)+by+frames.length)%frames.length].focus();else move(by)});
let startX;modal.ontouchstart=e=>startX=e.touches[0].clientX;modal.ontouchend=e=>{let d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>55)show(current-Math.sign(d))};
strip.onscroll=progress;new ResizeObserver(progress).observe(strip);progress();
})();
