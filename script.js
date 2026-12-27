const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
function closeMenu(){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open')}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
 const filter=button.dataset.filter;
 document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 document.querySelectorAll('.project').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter});
}));
const projects=[
 {category:'COMPUTER VISION / 01',title:'E-JUST Attendance System',description:'A face-recognition attendance system for E-JUST. The project applies computer vision to identify individuals and support attendance tracking.',tags:['Face recognition','Computer vision']},
 {category:'COMPUTER VISION / 02',title:'Car License Detection',description:'A computer vision project focused on detecting vehicle license plates using image processing and object detection techniques.',tags:['Object detection','Image processing']},
 {category:'GENERATIVE AI / 03',title:'RAG System for Filgoa',description:'A retrieval-augmented generation project for Filgoa, connecting relevant source information with AI-generated responses.',tags:['RAG','LLMs']},
 {category:'COMPUTER VISION / 04',title:'Real-Time ASL Inference',description:'A real-time American Sign Language inference project using MediaPipe for visual input and TensorFlow Lite for model inference.',tags:['MediaPipe','TensorFlow Lite']}
];
const dialog=document.querySelector('#project-dialog');let opener;
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>{
 const p=projects[Number(b.dataset.project)];opener=b;
 document.querySelector('#dialog-category').textContent=p.category;
 document.querySelector('#dialog-title').textContent=p.title;
 document.querySelector('#dialog-description').textContent=p.description;
 document.querySelector('#dialog-chips').replaceChildren(...p.tags.map(tag=>{const s=document.createElement('span');s.textContent=tag;return s}));
 dialog.showModal();
}));
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.querySelector('#dialog-contact').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{if(opener)opener.focus()});
document.querySelector('#copy-email').addEventListener('click',async()=>{
 const status=document.querySelector('#copy-status');
 try{await navigator.clipboard.writeText('marwannagy424@gmail.com');status.textContent='Email copied.'}
 catch{status.textContent='Email: marwannagy424@gmail.com'}
});
