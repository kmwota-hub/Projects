const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const store = {
  get(key, fallback){ try{return JSON.parse(localStorage.getItem('tdc_'+key)) ?? fallback}catch{return fallback} },
  set(key,value){ localStorage.setItem('tdc_'+key,JSON.stringify(value)) }
};
let profile = store.get('profile',{name:'You',about:''});
let posts = store.get('posts',[
 {id:'welcome1',name:'TDC Youth',text:'Welcome to our youth community space! Let’s use this platform to encourage one another, share what we are learning and grow together in Christ. ❤️',time:'Welcome message',likes:[],comments:[]},
 {id:'welcome2',name:'Youth Family',text:'What is one Bible verse that has encouraged you recently? Share it below — someone might need that reminder today.',time:'Community prompt',likes:[],comments:[]}
]);
let prayers = store.get('prayers',[
 {id:'pray1',name:'A fellow youth',text:'Pray that we may remain consistent in our walk with God and support one another through every season.',anonymous:true,prayed:0}
]);
const initials = n => (n||'Y').trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function go(page){$$('.page').forEach(p=>p.classList.toggle('active',p.id===page));$$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.nav===page));window.location.hash=page;window.scrollTo({top:0,behavior:'smooth'});if(page==='community')renderFeed();if(page==='prayer')renderPrayers()}
$$('[data-nav]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.nav)));
$$('[data-goto]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.goto)));
$('#notificationsBtn').addEventListener('click',()=>toast('You’re all caught up!'));
function renderProfile(){const name=profile.name||'You';$('#profileTop').textContent=initials(name);$('#profileAvatar').textContent=initials(name);$('#displayName').value=profile.name==='You'?'':profile.name;$('#aboutMe').value=profile.about||''}
function renderFeed(){
 const feed=$('#feed');feed.innerHTML='';
 if(!posts.length){feed.innerHTML='<div class="empty-state">No posts yet. Be the first to encourage the family.</div>';return}
 posts.forEach(p=>{const card=document.createElement('article');card.className='post-card';const liked=p.likes.includes(profile.name);card.innerHTML=`<div class="post-top"><div class="avatar">${escapeHTML(initials(p.name))}</div><div class="post-author"><b>${escapeHTML(p.name)}</b><small>${escapeHTML(p.time)}</small></div></div><p class="post-body">${escapeHTML(p.text)}</p><div class="post-actions"><button class="${liked?'liked':''}" data-like="${p.id}">♥ ${p.likes.length} ${p.likes.length===1?'Encouragement':'Encouragements'}</button><button data-comment="${p.id}">💬 ${p.comments.length} Comment</button></div><div class="comments" id="comments-${p.id}">${p.comments.map(c=>`<p class="comment-line"><b>${escapeHTML(c.name)}:</b> ${escapeHTML(c.text)}</p>`).join('')}</div>`;feed.append(card)});
 $$('[data-like]',feed).forEach(b=>b.onclick=()=>{const p=posts.find(x=>x.id===b.dataset.like);p.likes=p.likes.includes(profile.name)?p.likes.filter(n=>n!==profile.name):[...p.likes,profile.name];store.set('posts',posts);renderFeed()});
 $$('[data-comment]',feed).forEach(b=>b.onclick=()=>{const p=posts.find(x=>x.id===b.dataset.comment);const val=prompt('Write an encouraging comment:');if(val&&val.trim()){p.comments.push({name:profile.name,text:val.trim().slice(0,220)});store.set('posts',posts);renderFeed()}});
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#postText').addEventListener('input',e=>$('#charCount').textContent=`${e.target.value.length}/500`);
$('#publishPost').onclick=()=>{const text=$('#postText').value.trim();if(!text)return toast('Write a message before posting.');posts.unshift({id:Date.now().toString(),name:profile.name||'You',text,time:'Just now',likes:[],comments:[]});store.set('posts',posts);$('#postText').value='';$('#charCount').textContent='0/500';renderFeed();toast('Your post has been added.')};
function renderPrayers(){const list=$('#prayerList');list.innerHTML='';if(!prayers.length){list.innerHTML='<div class="empty-state">No prayer requests yet. You can start the prayer wall.</div>';return}prayers.forEach(p=>{const el=document.createElement('article');el.className='prayer-card';el.innerHTML=`<div class="post-top"><div class="avatar">🙏</div><div class="post-author"><b>${p.anonymous?'A fellow youth':escapeHTML(p.name)}</b><small>Prayer request</small></div></div><p>${escapeHTML(p.text)}</p><button data-prayed="${p.id}">🙏 I’m praying · ${p.prayed}</button>`;list.append(el)});$$('[data-prayed]',list).forEach(b=>b.onclick=()=>{const p=prayers.find(x=>x.id===b.dataset.prayed);p.prayed++;store.set('prayers',prayers);renderPrayers();toast('Thank you for standing with them in prayer.')})}
$('#submitPrayer').onclick=()=>{const text=$('#prayerText').value.trim();if(!text)return toast('Please add your prayer request first.');prayers.unshift({id:Date.now().toString(),name:profile.name||'You',text,anonymous:$('#anonymousPrayer').checked,prayed:0});store.set('prayers',prayers);$('#prayerText').value='';$('#anonymousPrayer').checked=false;renderPrayers();toast('Your prayer request has been shared.')};
$$('.rsvp').forEach(b=>b.onclick=()=>{const key='tdc_rsvp_'+b.dataset.event;const isOn=store.get(key,false);store.set(key,!isOn);b.textContent=!isOn?'You’re interested ✓':(b.dataset.event==='Youth Fellowship'?'I’m interested':'Keep me updated');toast(!isOn?'Your interest has been saved on this device.':'Your interest was removed.')});
$('#saveProfile').onclick=()=>{const name=$('#displayName').value.trim();if(!name)return toast('Please enter your name.');profile={name,about:$('#aboutMe').value.trim()};store.set('profile',profile);renderProfile();toast('Profile saved on this device.')};
$('#profileTop').onclick=()=>go('profile');
renderProfile();renderFeed();renderPrayers();
const initial=(location.hash||'#home').slice(1);if($('#'+initial))go(initial);