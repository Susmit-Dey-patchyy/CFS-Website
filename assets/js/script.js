const config = window.GYM_CONFIG;

document.documentElement.style.setProperty('--accent', config.accent);
document.querySelector('.hero-photo').style.backgroundImage=`url('${config.photos.hero}')`;
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const waUrl = message => `https://wa.me/${config.whatsapp.replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;

$$('[data-gym]').forEach(el => { const key=el.dataset.gym; if(config[key]!==undefined) el.textContent=config[key]; });
$$('[data-photo]').forEach(el => { const src=config.photos[el.dataset.photo]; if(src) el.src=src; });
$$('[data-logo]').forEach(el => { el.src=config.logo; el.alt=config.fullName; });
$$('[data-contact="phone"]').forEach(el => { el.href=`tel:${config.agencyPhone.replace(/\s/g,'')}`; el.textContent=`Call ${config.agencyName}: ${config.agencyPhone}`; });
$$('[data-dev-link]').forEach(el=>{el.textContent=`Contact ${config.agencyName} about this sample ↗`;el.href=`https://wa.me/${config.agencyWhatsapp}?text=${encodeURIComponent('Hi, I am reviewing the CFS gym website sample and would like to discuss this website with OPAQUE pvt ltd.')}`;el.target='_blank';el.rel='noopener noreferrer';});
const previewNote=$('.preview-banner span');if(previewNote)previewNote.innerHTML='<b>WEBSITE SAMPLE</b> · Gym details and member stories are shown for owner review. Enquiries go to the agency.';
$$('*').forEach(el=>{if(el.children.length===0&&el.textContent.includes('web developer'))el.textContent=el.textContent.replaceAll('web developer',config.agencyName);});
$$('[data-directions]').forEach(el => el.href=config.mapLink||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.mapQuery)}`);
const map=$('[data-map]'); map.src=`https://www.google.com/maps?q=${encodeURIComponent(config.mapQuery)}&output=embed`;
$('#year').textContent=new Date().getFullYear();

$('#service-grid').innerHTML=config.services.map((s,i)=>`<article class="service-card reveal"><div class="service-photo"><img src="${s.image}" alt="${s.name}" loading="lazy" decoding="async"><span>${s.number} / ${s.category}</span></div><div class="service-info"><h3>${s.name}</h3><p>${s.description}</p><a class="arrow-link wa-link" data-message="Hi! I'd like to ask about ${s.name}." href="#contact">Explore coaching <b>↗</b></a></div></article>`).join('');
const gallery=$('#gallery-grid'); gallery.innerHTML=config.gallery.map((g,i)=>`<button class="gallery-item gallery-${i%5} reveal" data-index="${i}" data-category="${g.category}" aria-label="View ${g.caption}"><img src="${g.src}" alt="${g.caption}" loading="lazy" decoding="async"><span>${g.category} <b>↗</b></span></button>`).join('');
$('#gallery-count').textContent=`${config.gallery.length} PHOTOS`;
$('#plans').innerHTML=config.plans.map(p=>`<article class="plan reveal ${p.popular?'popular':''}">${p.popular?'<span class="popular-tag">MOST POPULAR</span>':''}<p class="plan-name">${p.name}</p><p class="price"><small>${config.currency}</small><strong class="price-value" data-count-to="${p.price}" data-format="inr" aria-label="${config.currency}${p.price.toLocaleString('en-IN')}">${p.price.toLocaleString('en-IN')}</strong><span>${p.period}</span></p><p class="plan-note">${p.feeNote}</p><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul><a class="button wa-link" data-message="Hi! ${p.message}" href="#contact">Choose this plan ↗</a></article>`).join('');
$('#faq').innerHTML=config.faq.map((f,i)=>`<details id="faq-${i+1}" ${i===0?'open':''}><summary aria-controls="faq-answer-${i+1}" aria-expanded="${i===0}">${f.q}<span aria-hidden="true">+</span></summary><div class="faq-answer" id="faq-answer-${i+1}"><p data-type="words">${f.a}</p></div></details>`).join('');
$('#hours').innerHTML=`<p class="hours-title">OPENING HOURS</p>${config.hours.map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}`;
$('#socials').innerHTML=config.socials.map(s=>`<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.name} ↗</a>`).join('');
function applyWhatsApp(){ $$('.wa-link,.floating-wa').forEach(a=>{a.href=`https://wa.me/${config.agencyWhatsapp}?text=${encodeURIComponent(`CFS WEBSITE SAMPLE — ${a.dataset.message||'I would like to discuss buying or customizing this website.'}`)}`;a.target='_blank';a.rel='noopener noreferrer';}); }
applyWhatsApp();
$('#enquiry').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`CFS WEBSITE SAMPLE — Agency enquiry for ${config.agencyName}. Name: ${d.get('name')}. I would like to discuss: ${d.get('goal')}. Preferred contact time: ${d.get('time')}.${d.get('note')?` Note: ${d.get('note')}`:''}`;window.open(`https://wa.me/${config.agencyWhatsapp}?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer');});

// Compare control supports pointer, touch and keyboard via the native range input.
const compare=$('#compare'), range=$('input[type="range"]',compare), compareBefore=$('.compare-before img',compare), compareAfter=$('.compare-after',compare), comparePairs=$$('[data-progress-pair]',compare);
range.addEventListener('input',()=>compare.style.setProperty('--split',`${range.value}%`));
comparePairs.forEach(button=>button.addEventListener('click',()=>{const pair=config.progressPairs[Number(button.dataset.progressPair)];if(!pair)return;compareBefore.src=pair.before;compareBefore.alt=pair.beforeAlt;compareAfter.src=pair.after;compareAfter.alt=pair.afterAlt;$('[data-compare-label="before"]',compare).textContent=pair.beforeLabel;$('[data-compare-label="after"]',compare).textContent=pair.afterLabel;comparePairs.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});}));

// Gallery filter and accessible modal lightbox.
let activeGallery=config.gallery.map((_,i)=>i), lightIndex=0; const box=$('#lightbox'), boxImg=$('img',box), caption=$('figcaption',box);
function showLight(i){lightIndex=(i+activeGallery.length)%activeGallery.length;const item=config.gallery[activeGallery[lightIndex]];boxImg.src=item.src;boxImg.alt=item.caption;caption.textContent=`${item.caption} · ${item.category}`;const next=config.gallery[activeGallery[(lightIndex+1)%activeGallery.length]],prev=config.gallery[activeGallery[(lightIndex-1+activeGallery.length)%activeGallery.length]];[next,prev].forEach(g=>{const im=new Image();im.src=g.src;});}
$$('.filter').forEach(btn=>btn.addEventListener('click',()=>{$$('.filter').forEach(b=>b.classList.toggle('active',b===btn));activeGallery=config.gallery.map((g,i)=>g.category===btn.dataset.filter||btn.dataset.filter==='All'?i:-1).filter(i=>i>=0);$$('.gallery-item').forEach(el=>{const show=activeGallery.includes(Number(el.dataset.index));el.classList.toggle('filter-hidden',!show);if(show)el.hidden=false;else setTimeout(()=>{el.hidden=true;},220);});$('#gallery-count').textContent=`${activeGallery.length} PHOTOS`;$('#gallery-count').removeAttribute('data-rolled');window.dispatchEvent(new CustomEvent('cfs:text-rendered',{detail:{root:$('#gallery-count')}})); }));
gallery.addEventListener('click',e=>{const item=e.target.closest('.gallery-item');if(!item)return;activeGallery=config.gallery.map((g,i)=>g.category===$('.filter.active').dataset.filter||$('.filter.active').dataset.filter==='All'?i:-1).filter(i=>i>=0);showLight(activeGallery.indexOf(Number(item.dataset.index)));box.showModal();$('.lightbox-close',box).focus();});
$('.lightbox-close',box).addEventListener('click',()=>box.close());$('.lightbox-next',box).addEventListener('click',()=>showLight(lightIndex+1));$('.lightbox-prev',box).addEventListener('click',()=>showLight(lightIndex-1));box.addEventListener('click',e=>{if(e.target===box)box.close();});box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')showLight(lightIndex+1);if(e.key==='ArrowLeft')showLight(lightIndex-1);});
let touchX=0;box.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true});box.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>50)showLight(lightIndex+(dx<0?1:-1));},{passive:true});

// Testimonial carousel.
let quoteIndex=0;function renderQuote(){const card=$('.quote-card');card.classList.add('is-changing');const q=config.testimonials[quoteIndex];$('#quote-text').textContent=q.quote;$('#quote-name').textContent=q.name;$('#quote-meta').textContent=q.meta;$('#quote-count').textContent=`0${quoteIndex+1} / 0${config.testimonials.length}`;$('#quote-count').removeAttribute('data-rolled');window.dispatchEvent(new CustomEvent('cfs:text-rendered',{detail:{root:card}}));setTimeout(()=>card.classList.remove('is-changing'),180);}renderQuote();$('#quote-next').onclick=()=>{quoteIndex=(quoteIndex+1)%config.testimonials.length;renderQuote();};$('#quote-prev').onclick=()=>{quoteIndex=(quoteIndex-1+config.testimonials.length)%config.testimonials.length;renderQuote();};

// Mobile navigation, scroll progress, active section and reveal effects.
const menu=$('.menu'),nav=$('.nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);});$$('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const sections=$$('main section[id]'),navLinks=$$('.nav a[href^="#"]');if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$('.reveal',e.target).forEach((el,i)=>setTimeout(()=>{el.style.setProperty('--item-delay',`${i*75}ms`);el.classList.add('shown');},i*65));navLinks.forEach(a=>a.classList.toggle('current',a.hash===`#${e.target.id}`));moveNavIndicator(navLinks.find(a=>a.classList.contains('current')));}}),{threshold:.12});sections.forEach(s=>io.observe(s));}else $$('.reveal').forEach(el=>el.classList.add('shown'));
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;$('.progress').style.transform=`scaleX(${max?scrollY/max:0})`;},{passive:true});
// One short intro per tab session; no animation for reduced-motion users.
try{if(sessionStorage.getItem('cfs-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.body.classList.add('intro-done');else{sessionStorage.setItem('cfs-intro','1');setTimeout(()=>document.body.classList.add('intro-done'),850);}}catch{document.body.classList.add('intro-done');}

// Intro can be dismissed early by click, Enter or Escape.
const intro=$('.intro');intro.addEventListener('click',()=>document.body.classList.add('intro-done'));document.addEventListener('keydown',e=>{if(!document.body.classList.contains('intro-done')&&(e.key==='Escape'||e.key==='Enter'))document.body.classList.add('intro-done');});

// Shared interaction primitives. Pointer-only effects are never initialized on touch/reduced-motion devices.
const finePointer=matchMedia('(hover: hover) and (pointer: fine)').matches;
const motionOK=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function initSpotlightTilt(){if(!finePointer||!motionOK)return;$$('.service-card,.plan,.faq details,.contact-form').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--mx',`${x*100}%`);card.style.setProperty('--my',`${y*100}%`);card.style.setProperty('--rx',`${(0.5-y)*4}deg`);card.style.setProperty('--ry',`${(x-0.5)*4}deg`);});card.addEventListener('pointerleave',()=>{card.style.removeProperty('--rx');card.style.removeProperty('--ry');});});}
function initMagnetic(){if(!finePointer||!motionOK)return;$$('.button').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy);if(d<85)el.style.translate=`${dx*.1}px ${dy*.12}px`;});el.addEventListener('pointerleave',()=>el.style.removeProperty('translate'));});}
function initCursor(){if(!finePointer||!motionOK)return;document.body.classList.add('has-custom-cursor');const dot=document.createElement('span'),ring=document.createElement('span');dot.className='cursor-dot';ring.className='cursor-ring';document.body.append(dot,ring);let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,frame=0,label='';document.addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(function draw(){dot.style.transform=`translate3d(${x}px,${y}px,0)`;rx+=(x-rx)*.18;ry+=(y-ry)*.18;ring.style.transform=`translate3d(${rx}px,${ry}px,0)`;if(Math.hypot(x-rx,y-ry)>.35)frame=requestAnimationFrame(draw);else frame=0;});});document.addEventListener('pointerover',e=>{const target=e.target.closest('a,button,[role="button"],input,summary');if(target)ring.classList.add('is-active');const tile=e.target.closest('.gallery-item'),slider=e.target.closest('.compare-box');const next=tile?'VIEW':slider?'DRAG':'';if(next!==label){label=next;ring.dataset.label=next;}});document.addEventListener('pointerout',e=>{if(!e.relatedTarget?.closest('a,button,[role="button"],input,summary'))ring.classList.remove('is-active');});}
initSpotlightTilt();initMagnetic();initCursor();

// Active navigation underline glides to the selected item.
function moveNavIndicator(link){if(!link)return;const r=link.getBoundingClientRect(),p=nav.getBoundingClientRect();nav.style.setProperty('--nav-x',`${r.left-p.left}px`);nav.style.setProperty('--nav-w',`${r.width}px`);}
navLinks.forEach(link=>{link.addEventListener('mouseenter',()=>moveNavIndicator(link));link.addEventListener('focus',()=>moveNavIndicator(link));});const activeLink=$('.nav .current')||navLinks[0];moveNavIndicator(activeLink);window.addEventListener('resize',()=>moveNavIndicator($('.nav .current')||navLinks[0]),{passive:true});

// Mobile menu locks background scroll and returns focus to its trigger.
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';document.body.classList.toggle('menu-open',open);if(!open)navLinks[0]?.focus({preventScroll:true});});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){menu.click();menu.focus();}});

// Hide the compact header on downward scroll; reveal it on upward scroll.
let lastY=scrollY,scrollRaf=0;window.addEventListener('scroll',()=>{if(scrollRaf)return;scrollRaf=requestAnimationFrame(()=>{const y=scrollY,delta=y-lastY;$('.header').classList.toggle('is-compact',y>90);if(y>180&&delta>5&&!document.body.classList.contains('menu-open'))$('.header').classList.add('is-away');else if(delta< -3||y<120) $('.header').classList.remove('is-away');lastY=y;scrollRaf=0;});},{passive:true});

// First-view slider demonstration; skipped once touched, focused, or with reduced motion.
let sliderTouched=false;['pointerdown','touchstart','focusin','input'].forEach(type=>range.addEventListener(type,()=>{sliderTouched=true;compare.classList.remove('demo-sweep');},{once:true,passive:true}));if(motionOK&&'IntersectionObserver'in window){const sliderObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!sliderTouched){compare.classList.add('demo-sweep');setTimeout(()=>compare.classList.remove('demo-sweep'),1900);sliderObserver.disconnect();}},{threshold:.55});sliderObserver.observe(compare);}

// FAQ state is reflected for assistive technology.
$$('.faq details').forEach(item=>{item.querySelector('summary').setAttribute('aria-expanded',item.open);item.addEventListener('toggle',()=>item.querySelector('summary').setAttribute('aria-expanded',item.open));});

// Touch/pointer swipes advance testimonials without auto-playing.
let quoteStart=0;const quoteCard=$('.quote-card');quoteCard.addEventListener('pointerdown',e=>quoteStart=e.clientX);quoteCard.addEventListener('pointerup',e=>{const dx=e.clientX-quoteStart;if(Math.abs(dx)>55)(dx<0?$('#quote-next'):$('#quote-prev')).click();});

// Soft photo entrance only after each image has loaded, preventing visible layout shifts.
$$('img').forEach(img=>{img.classList.add('image-loading');const ready=()=>img.classList.add('image-ready');if(img.complete)ready();else{img.addEventListener('load',ready,{once:true});img.addEventListener('error',ready,{once:true});}});

// Pointer parallax is tiny and limited to the hero/story image on capable desktops.
if(finePointer&&motionOK){let parallaxFrame=0;const hero=$('.hero'),heroPhoto=$('.hero-photo');hero.addEventListener('pointermove',e=>{if(parallaxFrame)return;parallaxFrame=requestAnimationFrame(()=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;heroPhoto.style.setProperty('--px',`${x*-7}px`);heroPhoto.style.setProperty('--py',`${y*-5}px`);parallaxFrame=0;});},{passive:true});$('.story-image').addEventListener('pointermove',e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--story-x',`${(e.clientX-r.left-r.width/2)*.012}px`);});$('.story-image').addEventListener('pointerleave',e=>e.currentTarget.style.removeProperty('--story-x'));}

// Hide the floating preview contact over the footer and modal/menu surfaces.
if('IntersectionObserver'in window){const footerObserver=new IntersectionObserver(entries=>document.body.classList.toggle('footer-visible',entries.some(entry=>entry.isIntersecting)),{threshold:.08});footerObserver.observe($('.footer'));}
