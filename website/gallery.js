const viewer=document.querySelector('dialog'), picture=viewer.querySelector('img');
const [closeButton,prev,next]=viewer.querySelectorAll('button');
let group,index;
function show(i){
 index=(i+group.length)%group.length;
 picture.src=group[index].href;
 picture.alt=group[index].firstElementChild.alt;
 viewer.querySelector('span').textContent=picture.alt+' · '+(index+1)+' / '+group.length;
}
document.querySelectorAll('[data-photo]').forEach(link=>link.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 group=[...link.parentElement.children];
 show(group.indexOf(link));viewer.showModal();
});
closeButton.onclick=()=>viewer.close();
prev.onclick=()=>show(index-1);
next.onclick=()=>show(index+1);
viewer.onkeydown=e=>{
 if(e.key==='ArrowRight')next.click();
 if(e.key==='ArrowLeft')prev.click();
};
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
