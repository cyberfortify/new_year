/* For You, My Love — 2027 | Vanilla JavaScript. Edit the gift-config JSON in index.html. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const originalHTML='<!DOCTYPE html>\n'+document.documentElement.outerHTML;
const initial=JSON.parse($('#gift-config').textContent);const clone=x=>JSON.parse(JSON.stringify(x));
const storageKey='for-you-2027-draft-local-v1';
let config=clone(initial),current=0,released=false,letterOpened=false,celebrateTimer,focusBefore;
const editorAllowed=!initial.gift || new URLSearchParams(location.search).has('edit');
if(editorAllowed){try{const cached=JSON.parse(localStorage.getItem(storageKey)||'null');if(cached&&cached.recipient&&Array.isArray(cached.photos))config={...config,...cached}}catch{}}
document.body.classList.toggle('gift-mode',!editorAllowed);
const chapters=$$('.chapter');
function setText(selector,value){$$(selector).forEach(e=>e.textContent=value)}
function imgSet(img,src){if(src){img.src=src;img.hidden=false;return true}img.removeAttribute('src');img.hidden=true;return false}
// Render the names, messages, promises and memories.
function render(){
 setText('.recipient',config.recipient||'my love');setText('.sender',config.sender||'Your person');
 $('#heroName').textContent=(config.recipient||'my love')+'.';$('#introText').textContent=config.intro;$('#memoryText').textContent=config.memory;$('#letterText').textContent=config.letter;$('#finalText').textContent=config.final;
 $('#moon').classList.toggle('has-photo',imgSet($('#moonPhoto'),config.photos[2]));$('#finalPhoto').classList.toggle('visible',imgSet($('#finalPhoto'),config.photos[2]));
 const p=$('#promises');p.replaceChildren();config.promises.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.className='promise';b.setAttribute('aria-expanded','false');const icon=document.createElement('span');icon.className='promise-symbol';icon.textContent=['♡','✧','∞'][i];const h=document.createElement('h3');h.textContent=v.title;const hint=document.createElement('small');hint.textContent='Tap to reveal';const detail=document.createElement('p');detail.textContent=v.text;b.append(icon,h,hint,detail);b.onclick=()=>{b.classList.toggle('open');b.setAttribute('aria-expanded',String(b.classList.contains('open')))};p.append(b)});
 const g=$('#memoryGrid');g.replaceChildren();config.photos.forEach((src,i)=>{if(!src&&!editorAllowed)return;const b=document.createElement('button');b.className='polaroid';b.style.setProperty('--r',['-7deg','4deg','-3deg'][i]);const picture=document.createElement('div');picture.className='picture';if(src){const im=document.createElement('img');im.src=src;im.alt=config.captions[i];picture.append(im)}else{const placeholder=document.createElement('span');placeholder.className='placeholder';placeholder.textContent='♡';const sub=document.createElement('small');sub.textContent='Add a photo';placeholder.append(sub);picture.append(placeholder)}const cap=document.createElement('span');cap.className='caption';cap.textContent=config.captions[i];b.append(picture,cap);b.onclick=()=>{if(!src){if(editorAllowed)openEditor();return}$('#lightboxImg').src=src;$('#lightbox').classList.add('show');$('#closeLightbox').focus()};g.append(b)});
}
// Chapter navigation.
function go(index){index=Math.max(0,Math.min(chapters.length-1,index));clearTimeout(celebrateTimer);current=index;chapters.forEach((c,i)=>{c.classList.toggle('active',i===index);c.setAttribute('aria-hidden',i===index?'false':'true')});$$('#progress button').forEach((b,i)=>{b.classList.toggle('active',i===index);b.classList.toggle('past',i<index);b.setAttribute('aria-current',i===index?'step':'false')});$('#chapterName').textContent=chapters[index].dataset.name;$('#prevBtn').disabled=index===0;$('#nextBtn').disabled=index===chapters.length-1;$('#ambient').classList.toggle('finale',index===5);window.scrollTo({top:0,behavior:'instant'});if(index===5){celebrateTimer=setTimeout(celebrate,500)}}
chapters.forEach((c,i)=>{const b=document.createElement('button');b.title=c.dataset.name;b.setAttribute('aria-label',c.dataset.name);b.onclick=()=>go(i);$('#progress').append(b)});
$$('[data-next]').forEach(b=>b.onclick=()=>go(current+1));$('#nextBtn').onclick=()=>go(current+1);$('#prevBtn').onclick=()=>go(current-1);
// Wish lantern interaction.
function resetWish(){released=false;$('#lantern').classList.remove('released');$('#lanternCaption').classList.remove('hidden');$('#wishBtn').disabled=false;$('#wishInput').value='';$('#wishInput').disabled=false;$('#wishMessage').textContent=''}
function releaseWish(){if(released)return;released=true;$('#lantern').classList.add('released');$('#lanternCaption').classList.add('hidden');$('#wishBtn').disabled=true;$('#wishInput').disabled=true;const wish=$('#wishInput').value.trim();$('#wishMessage').textContent=wish?'“'+wish+'” — sent to the stars. ♡':'May our little wish find its way to the stars. ♡';for(let i=0;i<3;i++)setTimeout(()=>burst(innerWidth*(.35+Math.random()*.3),innerHeight*(.24+Math.random()*.18),['#ffd99b','#ff9fb5']),i*350)}
$('#wishBtn').onclick=releaseWish;$('#lantern').onclick=releaseWish;
// Opening and replaying the love letter.
function revealLetter(){letterOpened=true;$('#envelope').hidden=true;$('#envelope').style.display='none';$('#paper').classList.add('revealed');$('#letterNext').textContent='One last thing ♡'}
$('#envelope').onclick=revealLetter;$('#letterNext').onclick=()=>letterOpened?go(5):revealLetter();
$('#replayBtn').onclick=()=>{resetWish();letterOpened=false;$('#envelope').hidden=false;$('#envelope').style.display='';$('#paper').classList.remove('revealed');$('#letterNext').textContent='Open my letter ♡';render();go(0)};
$('#celebrateBtn').onclick=celebrate;
$('#closeLightbox').onclick=()=>$('#lightbox').classList.remove('show');$('#lightbox').onclick=e=>{if(e.target===$('#lightbox'))$('#lightbox').classList.remove('show')};
// Personalization form.
function fillEditor(){
 $$('[data-field]').forEach(el=>el.value=config[el.dataset.field]||'');
 const p=$('#promiseFields');p.replaceChildren();config.promises.forEach((v,i)=>{[['title','Promise '+(i+1)+' title'],['text','Promise '+(i+1)+' message']].forEach(([key,label])=>{const wrap=document.createElement('label');wrap.className='field';wrap.textContent=label;const el=document.createElement(key==='title'?'input':'textarea');el.value=v[key];el.oninput=()=>{config.promises[i][key]=el.value;render()};wrap.append(el);p.append(wrap)})});
 const photos=$('#photoFields');photos.replaceChildren();['Her photo','Your photo','Couple photo'].forEach((name,i)=>{const row=document.createElement('div');row.className='photo-field';const preview=document.createElement('div');preview.className='photo-preview';if(config.photos[i]){const im=document.createElement('img');im.src=config.photos[i];preview.append(im)}else preview.textContent='♡';const controls=document.createElement('div');const label=document.createElement('label');label.textContent=name;const input=document.createElement('input');input.type='file';input.accept='image/*';input.setAttribute('aria-label',name);input.onchange=async()=>{if(!input.files[0])return;try{config.photos[i]=await resizeImage(input.files[0]);render();fillEditor();persist(false);$('#editorStatus').textContent='Photo added.'}catch{$('#editorStatus').textContent='Could not open this image. Try a JPG or PNG.'}};const caption=document.createElement('input');caption.value=config.captions[i];caption.setAttribute('aria-label',name+' caption');caption.style.cssText='width:100%;margin-top:7px;padding:6px;color:var(--cream);background:#120f24;border:1px solid var(--line);border-radius:5px';caption.oninput=()=>{config.captions[i]=caption.value;render()};label.append(input);controls.append(label,caption);if(config.photos[i]){const remove=document.createElement('button');remove.className='text-button';remove.textContent='Remove photo';remove.onclick=()=>{config.photos[i]='';render();fillEditor();persist(false)};controls.append(remove)}row.append(preview,controls);photos.append(row)})
}
$$('[data-field]').forEach(el=>el.oninput=()=>{config[el.dataset.field]=el.value;render()});
// Resize uploaded photos and store them as portable data URLs.
function resizeImage(file){return new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),im=new Image();im.onload=()=>{try{const size=1000,ratio=Math.min(1,size/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*ratio));c.height=Math.max(1,Math.round(im.height*ratio));const ctx=c.getContext('2d');ctx.fillStyle='#f4e0d3';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.84))}catch(e){reject(e)}finally{URL.revokeObjectURL(url)}};im.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Invalid image'))};im.src=url})}
function persist(show=true){try{localStorage.setItem(storageKey,JSON.stringify(config));if(show)$('#editorStatus').textContent='Saved on this device.'}catch{if(show)$('#editorStatus').textContent='Browser storage is full. Download your gift to keep these changes.'}}
function openEditor(){if(!editorAllowed)return;focusBefore=document.activeElement;fillEditor();$('#drawer').classList.add('show');$('#backdrop').classList.add('show');$('#closeEditor').focus()}
function closeEditor(){persist(false);$('#drawer').classList.remove('show');$('#backdrop').classList.remove('show');if(focusBefore?.isConnected)focusBefore.focus()}
$('#editBtn').onclick=openEditor;$('#closeEditor').onclick=closeEditor;$('#backdrop').onclick=closeEditor;$('#saveBtn').onclick=()=>persist();$('#resetBtn').onclick=()=>{if(confirm('Remove your edits and restore the default gift?')){config=clone(initial);render();fillEditor();persist();$('#editorStatus').textContent='Restored original gift.'}};
/* Export a single, self-contained HTML file (no separate CSS/JS/photos needed). */
async function downloadGift(editable = false) {
  persist(false);
  const status = $('#editorStatus');
  const buttons = [$('#downloadBtn'), $('#sourceBtn')];
  buttons.forEach(button => button.disabled = true);
  status.textContent = 'Preparing your gift…';

  try {
    // Uploaded photos are already data URLs. Also embed local paths from index.html.
    const photos = await Promise.all(config.photos.map(async src => {
      if (!src || src.startsWith('data:')) return src;
      const response = await fetch(src);
      if (!response.ok) throw new Error('Could not load photo: ' + src);
      return resizeImage(await response.blob());
    }));
    const gift = { ...config, photos, gift: !editable };
    const json = JSON.stringify(gift).replace(/</g, '\\u003c');

    let html = originalHTML.replace(
      /(<script id="gift-config" type="application\/json">)[\s\S]*?(<\/script>)/,
      (_, open, close) => open + json + close
    );
    const style = $('#site-style');
    const script = $('#site-script');

    // On the local project, CSS and JS are separate files. In an exported gift,
    // both are already inlined (and the same download feature still works).
    if (style && style.tagName === 'LINK') {
      const response = await fetch(style.href);
      if (!response.ok) throw new Error('Could not load style.css');
      const css = await response.text();
      html = html.replace(
        /<link\b[^>]*\bid="site-style"[^>]*>/i,
        () => '<style id="site-style">' + css + '</' + 'style>'
      );
    }
    if (script && script.src) {
      const response = await fetch(script.src);
      if (!response.ok) throw new Error('Could not load script.js');
      const code = await response.text();
      html = html.replace(
        /<script\b[^>]*\bid="site-script"[^>]*\bsrc="[^"]+"[^>]*>\s*<\/script>/i,
        () => '<script id="site-script">' + code + '</' + 'script>'
      );
    }

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = editable
      ? 'Happy-New-Year-2027-Editable.html'
      : 'Happy-New-Year-2027-For-You.html';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = editable
      ? 'Editable HTML downloaded with all your changes.'
      : 'Gift downloaded! Your photos and messages are inside; send the HTML file to her.';
  } catch (error) {
    console.error(error);
    status.textContent = 'Could not export. Open this project through Live Server or localhost and check all photo paths.';
  } finally {
    buttons.forEach(button => button.disabled = false);
  }
}
$('#downloadBtn').onclick=()=>downloadGift(false);$('#sourceBtn').onclick=()=>downloadGift(true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#lightbox').classList.contains('show'))$('#lightbox').classList.remove('show');else if($('#drawer').classList.contains('show'))closeEditor()}if(e.key==='Tab'&&$('#drawer').classList.contains('show')){const focusable=[...$('#drawer').querySelectorAll('button,input,textarea')].filter(x=>!x.disabled);if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus()}}if(!['INPUT','TEXTAREA','BUTTON'].includes(document.activeElement.tagName)&&!$('#drawer').classList.contains('show')&&!$('#lightbox').classList.contains('show')){if(e.key==='ArrowRight')go(current+1);if(e.key==='ArrowLeft')go(current-1)}});
// Starfield and fireworks canvas animation.
const canvas=$('#sky'),ctx=canvas.getContext('2d'),rand=(a,b)=>a+Math.random()*(b-a);let w,h,stars=[],particles=[],rockets=[],raf;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){const d=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(260,Math.floor(w*h/3000))},()=>({x:Math.random()*w,y:Math.random()*h,r:rand(.35,1.5),phase:rand(0,6.3),speed:rand(.4,1.4)}))}
addEventListener('resize',size);size();
function burst(x,y,colors=['#ffd6a1','#ff92b4','#c8b2ff','#fff7db']){if(reduce)return;for(let i=0;i<64;i++){const a=rand(0,Math.PI*2),m=rand(1.2,4.2);particles.push({x,y,vx:Math.cos(a)*m,vy:Math.sin(a)*m,life:rand(50,95),max:95,c:colors[Math.floor(Math.random()*colors.length)],r:rand(1,2.3)})}}
function celebrate(){if(reduce)return;for(let i=0;i<7;i++)setTimeout(()=>{if(current===5)rockets.push({x:rand(w*.12,w*.88),y:h, target:rand(h*.12,h*.48),vy:-rand(7,10)})},i*260)}
function draw(t){ctx.clearRect(0,0,w,h);stars.forEach(s=>{const alpha=reduce?.5:.27+.55*(Math.sin(t*.001*s.speed+s.phase)+1)/2;ctx.globalAlpha=alpha;ctx.fillStyle='#ffe9d4';ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,6.3);ctx.fill();if(s.r>1.34){ctx.strokeStyle='#ffe9d48a';ctx.lineWidth=.5;ctx.beginPath();ctx.moveTo(s.x-3,s.y);ctx.lineTo(s.x+3,s.y);ctx.moveTo(s.x,s.y-3);ctx.lineTo(s.x,s.y+3);ctx.stroke()}});ctx.globalAlpha=1;rockets=rockets.filter(r=>{r.y+=r.vy;ctx.strokeStyle='#ffd6a1';ctx.beginPath();ctx.moveTo(r.x,r.y+20);ctx.lineTo(r.x,r.y);ctx.stroke();if(r.y<=r.target){burst(r.x,r.y);return false}return true});particles=particles.filter(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();return p.life>0});ctx.globalAlpha=1;raf=requestAnimationFrame(draw)}
render();go(0);raf=requestAnimationFrame(draw);

