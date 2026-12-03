const home=document.querySelector('#home'),game=document.querySelector('#game'),answer=document.querySelector('#answer'),feedback=document.querySelector('#feedback');
let solved=false;
let explanationTimer=null;
const explanation=document.querySelector('#explanation');
function cancelExplanation(){clearTimeout(explanationTimer);explanationTimer=null;answer.disabled=false;document.querySelector('.submit').disabled=false;}
function closeOverlays(){document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());if(!zoomDialog.hidden)closeProblem();}
function showExplanation(){cancelExplanation();closeOverlays();game.hidden=true;home.hidden=true;explanation.hidden=false;document.querySelector('#explanation-home').focus();}

try{localStorage.removeItem('palace-practice-solved');}catch{}
function markSolved(){document.querySelector('.practice').classList.toggle('solved',solved);document.querySelector('.practice').setAttribute('aria-label',solved?'연습문제 다시 풀기 (완료)':'연습문제 시작');}
markSolved();
function showHome(){cancelExplanation();closeOverlays();explanation.hidden=true;game.hidden=true;home.hidden=false;answer.value='';feedback.textContent='';feedback.className='';document.querySelector('.practice').focus();}
document.querySelector('.practice').addEventListener('click',()=>{home.hidden=true;game.hidden=false;});
document.querySelector('#go-home').addEventListener('click',showHome);
document.querySelector('form').addEventListener('submit',event=>{event.preventDefault();if(explanationTimer!==null)return;const value=answer.value.normalize('NFC').replace(/\s/g,'');const correct=value==='세종';if(correct){solved=true;markSolved();feedback.className='success';feedback.textContent='정답입니다! 2초 뒤 해설을 보여드려요.';answer.disabled=true;document.querySelector('.submit').disabled=true;explanationTimer=setTimeout(showExplanation,2000);return;}feedback.className=correct?'success':'error';feedback.textContent=value?'암호가 맞지 않아요. 다시 생각해 보세요.':'암호를 입력해 주세요.';});
document.querySelector('#hint').addEventListener('click',()=>document.querySelector('#hint-dialog').showModal());
const zoomDialog=document.querySelector('#zoom-dialog');
let requestedFullscreen=false;
function closeProblem(){
  zoomDialog.hidden=true;
  zoomDialog.dispatchEvent(new Event('close'));
}
document.querySelector('.question').addEventListener('click',()=>{
  zoomDialog.hidden=false;
  zoomDialog.querySelector('.close').focus();
  document.body.classList.add('problem-expanded');
  // Request synchronously within the tap gesture; keep the viewport overlay on unsupported tablets.
  if(document.documentElement.requestFullscreen){
    requestedFullscreen=true;
    try{Promise.resolve(document.documentElement.requestFullscreen()).catch(()=>{requestedFullscreen=false;});}
    catch{requestedFullscreen=false;}
  }
});
zoomDialog.addEventListener('close',()=>{
  document.body.classList.remove('problem-expanded');
  requestedFullscreen=false;
  if(document.fullscreenElement===document.documentElement){
    try{Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch{}
  }
  document.querySelector('.question').focus();
});
document.addEventListener('fullscreenchange',()=>{
  if(document.fullscreenElement===document.documentElement){
    // A fullscreen request can resolve after the user has already closed the viewer.
    if(zoomDialog.hidden){try{Promise.resolve(document.exitFullscreen()).catch(()=>{});}catch{}}
  }else if(requestedFullscreen&&!zoomDialog.hidden){
    closeProblem();
  }
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target===dialog){
      const rect=dialog.getBoundingClientRect();
      if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
    }
  });
});

zoomDialog.querySelector('.close').addEventListener('click',closeProblem);
document.addEventListener('keydown',event=>{
  if(zoomDialog.hidden)return;
  if(event.key==='Escape'){event.preventDefault();closeProblem();}
  if(event.key==='Tab'){event.preventDefault();zoomDialog.querySelector('.close').focus();}
});

function fitVisibleViewport(){
  document.documentElement.style.setProperty('--view-height',`${Math.round(window.visualViewport?.height||window.innerHeight)}px`);
}
fitVisibleViewport();
window.addEventListener('resize',fitVisibleViewport);
window.visualViewport?.addEventListener('resize',fitVisibleViewport);

document.querySelector('#explanation-home').addEventListener('click',showHome);
