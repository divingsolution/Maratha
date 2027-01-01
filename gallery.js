(() => {
  const views=[];
  const calm=matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-carousel]').forEach(box=>{
    const row=box.querySelector('.slides'), items=Array.from(row.children);
    const dots=box.querySelector('.controls'), prev=box.querySelector('.prev'), next=box.querySelector('.next');
    let page=0,count=0,size=0,raf=0;
    function update(){
      raf=0;
      const stride=items[1].offsetLeft-items[0].offsetLeft;
      if(!stride || row.clientWidth===0)return;
      size=stride;
      const pages=1+Math.round((row.scrollWidth-row.clientWidth)/size);
      if(pages!==count){
        count=pages;
        dots.replaceChildren();
        for(let i=0;i<count;i++){
          const b=document.createElement('button');
          b.className='dot';b.type='button';
          b.setAttribute('aria-label',box.dataset.carousel+' 사진 '+(i+1)+'번째 보기');
          b.addEventListener('click',()=>go(i));dots.append(b);
        }
        [dots,prev,next].forEach(el=>el.style.display=count===1?'none':'');
      }
      page=Math.max(0,Math.min(count-1,Math.round(row.scrollLeft/size)));
      Array.from(dots.children).forEach((el,i)=>el.setAttribute('aria-current',String(i===page)));
    }
    function schedule(){if(!raf)raf=requestAnimationFrame(update)}
    function go(i){
      if(!count)return;
      const n=(i+count)%count;
      row.scrollTo({left:n*size,behavior:calm.matches?'auto':'smooth'});
    }
    row.addEventListener('scroll',schedule,{passive:true});
    row.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();go(page+(e.key==='ArrowLeft'?-1:1));
      }
    });
    prev.addEventListener('click',()=>go(page-1));
    next.addEventListener('click',()=>go(page+1));
    if('ResizeObserver' in window)new ResizeObserver(schedule).observe(row);
    views.push(schedule);update();
  });
  window.addEventListener('resize',()=>views.forEach(refresh=>refresh()),{passive:true});

})();
