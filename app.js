const home=document.querySelector('#home'),game=document.querySelector('#game'),answer=document.querySelector('#answer'),feedback=document.querySelector('#feedback');
let solved=false;
try{localStorage.removeItem('palace-practice-solved');}catch{}
function markSolved(){document.querySelector('.practice').classList.toggle('solved',solved);document.querySelector('.practice').setAttribute('aria-label',solved?'연습문제 다시 풀기 (완료)':'연습문제 시작');}
markSolved();
function showHome(){game.hidden=true;home.hidden=false;answer.value='';feedback.textContent='';feedback.className='';document.querySelector('.practice').focus();}
document.querySelector('.practice').addEventListener('click',()=>{home.hidden=true;game.hidden=false;answer.focus();});
document.querySelector('#go-home').addEventListener('click',showHome);
document.querySelector('form').addEventListener('submit',event=>{event.preventDefault();const value=answer.value.normalize('NFC').replace(/\s/g,'');const correct=value==='세종';if(correct){solved=true;markSolved();}feedback.className=correct?'success':'error';feedback.textContent=correct?'정답입니다!':value?'암호가 맞지 않아요. 다시 생각해 보세요.':'암호를 입력해 주세요.';});
document.querySelector('#hint').addEventListener('click',()=>document.querySelector('#hint-dialog').showModal());
document.querySelector('.question').addEventListener('click',()=>document.querySelector('#zoom-dialog').showModal());
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});});
