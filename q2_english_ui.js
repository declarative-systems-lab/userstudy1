/* Manual English for Q2 key subspecifications, saved per path in this browser. */
(() => {
 const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const storageKey=(path,kind,key)=>'speclens:q2:key-english:encoded-20261214:'+JSON.stringify([path,kind,key]);
 window.Q2English={
  read(path,kind,key,fallback=''){
   try{return window.localStorage.getItem(storageKey(path,kind,key))??fallback;}
   catch{return fallback;}
  },
  editor(path,kind,key,text){
   return `<form class="q2-english-editor" data-q2-english-storage="${escape(storageKey(path,kind,key))}"><label for="q2EnglishText">English · ${kind==='field'?'field':'command'} subspecification</label><textarea id="q2EnglishText" name="english" rows="4" placeholder="Write your English description here…">${escape(text)}</textarea><div class="q2-english-actions"><button type="submit">Save English</button><span role="status" aria-live="polite"></span></div><small>Saves in this browser; blank text shows the formula.</small></form>`;
  }
 };
 document.addEventListener('input',event=>{
  const form=event.target.closest('.q2-english-editor');
  if(form)form.querySelector('[role="status"]').textContent='Unsaved changes';
 });
 document.addEventListener('submit',event=>{
  const form=event.target.closest('.q2-english-editor');
  if(!form?.dataset.q2EnglishStorage)return;
  event.preventDefault();
  const text=form.elements.english.value,status=form.querySelector('[role="status"]');
  try{window.localStorage.setItem(form.dataset.q2EnglishStorage,text);}
  catch{status.textContent='Could not save. Keep this text and allow browser storage, then retry.';return;}
  const original=form.closest('[data-q2-original]'),container=original.parentElement;
  const preview=container.querySelector('[data-q2-english-preview]');
  const content=document.createElement(text.trim()?'p':'pre');
  if(text.trim())content.className='manual-text';
  content.textContent=text.trim()||preview.dataset.formula;
  preview.replaceChildren(content);
  original.open=false;
  status.textContent='Saved in this browser';
 });
})();
