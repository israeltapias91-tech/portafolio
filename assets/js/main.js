// Typing
const words=["Backend Developer","Frontend Developer","Cofundador de AgroTech-T","Python · Java · JavaScript","Electrónica & IoT"];
let w=0,c=0,del=false;const el=document.getElementById('typed');
(function tick(){const s=words[w];el.textContent=s.slice(0,c);
  if(!del&&c<s.length)c++;else if(del&&c>0)c--;else if(!del){del=true;return setTimeout(tick,1400)}else{del=false;w=(w+1)%words.length}
  setTimeout(tick,del?40:80)})();
// Filtros
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  document.querySelectorAll('#filters button').forEach(x=>x.classList.toggle('active',x===b));
  document.querySelectorAll('.proj').forEach(p=>p.classList.toggle('hide',b.dataset.f!=='all'&&!p.dataset.lang.includes(b.dataset.f)))});
// Reveal
const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(r=>io.observe(r));
// Menú móvil
const L=document.getElementById('links');document.getElementById('burger').onclick=()=>L.classList.toggle('open');
L.querySelectorAll('a').forEach(a=>a.onclick=()=>L.classList.remove('open'));
document.getElementById('y').textContent=new Date().getFullYear();
