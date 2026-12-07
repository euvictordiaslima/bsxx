(()=>{
 const page=document.getElementById('page-chat'), root=document.getElementById('extra-chat');
 if(!page||!root)return;
 let expanded=false, previousFocus=null;
 function sync(){
  const b=root.querySelector('[data-expand-chat78]');
  if(!b)return;
  b.setAttribute('aria-pressed',String(expanded));
  b.setAttribute('aria-label',expanded?'Sair da tela cheia':'Expandir chat');
  if(b.dataset.expanded78===String(expanded))return; b.dataset.expanded78=String(expanded); b.innerHTML=expanded?'↙ <span>Restaurar</span>':'⛶ <span>Tela cheia</span>';
 }
 function set(value){
  expanded=value;document.body.classList.toggle('chat-full78',value);sync();
  if(!value&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-expand-chat78]');if(!b)return;
  if(!expanded)previousFocus=b;set(!expanded);
 });
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded&&!document.querySelector('#modalBackdrop.open')){e.preventDefault();set(false);}});
 new MutationObserver(()=>{if(expanded&&(!page.classList.contains('active')||!root.querySelector('.social-layout66')))set(false);else sync();}).observe(page,{attributes:true,attributeFilter:['class'],childList:true,subtree:true});
})();
