// Run with Node when content changes. Only the generated files are served.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
globalThis.window = {};
createRequire(import.meta.url)('../assets/js/config.js');
const c = window.GYM_CONFIG;
const escape = value => String(value).replace(/[&<>"']/g, ch =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[ch]);
const abs = path => new URL(path, c.siteUrl).href;
const tel = 'tel:' + c.phone.replace(/\s/g, '');
const chat = message => 'https://wa.me/' + c.whatsapp + '?text=' + encodeURIComponent(message);
const image = (src, alt, attrs = '') =>
  `<img src="${escape(src)}" alt="${escape(alt)}" ${attrs}>`;
const lazy = 'loading="lazy" decoding="async"';
const title = c.fullName + ' | Gym in Boral, Kolkata';
const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const openDays = c.openingDays.join() === weekdays.slice(0,6).join()
  ? 'Monday to Saturday' : c.openingDays.join(', ');
const closedDays = weekdays.filter(day => !c.openingDays.includes(day));
const closed = closedDays.length ? closedDays.join(', ') + ' closed' : '';
const time = value => {
  const [hour, minute] = value.split(':').map(Number);
  return (hour % 12 || 12) + ':' + String(minute).padStart(2,'0') + (hour < 12 ? ' am' : ' pm');
};
const session = s => time(s.opens) + ' – ' + time(s.closes);
const socialImage = abs('assets/images/cfs-social.jpg');
const schema = {
  '@context':'https://schema.org', '@type':'ExerciseGym', '@id':abs('#gym'),
  url:c.siteUrl, name:c.fullName, telephone:tel.slice(4), image:socialImage, logo:abs(c.logo),
  address: {'@type':'PostalAddress', ...c.postalAddress}, hasMap:c.mapLink,
  sameAs:c.socials.map(s => s.url), areaServed:c.areaServed,
  openingHoursSpecification:c.sessions.map(({opens, closes}) => ({
    '@type':'OpeningHoursSpecification', dayOfWeek:c.openingDays, opens, closes
  }))
};
const meta = (key,value) => `<meta ${key.startsWith('og:') ? 'property' : 'name'}="${key}" content="${escape(value)}">`;
const head = [
  `<title>${escape(title)}</title>`, meta('description',c.description),
  `<link rel="canonical" href="${escape(c.siteUrl)}">`, '<link rel="icon" href="assets/images/favicon.png">',
  ...Object.entries({'og:type':'website','og:url':c.siteUrl,'og:title':title,'og:site_name':c.fullName,
    'og:description':c.description,'og:image':socialImage,'og:image:width':1200,'og:image:height':630,
    'og:image:alt':'Inside the training floor at ' + c.fullName,'twitter:card':'summary_large_image',
    'twitter:title':title,'twitter:description':c.description,'twitter:image':socialImage}).map(([k,v])=>meta(k,v)),
  '<script type="application/ld+json">\n' + JSON.stringify(schema,null,2).replace(/</g,'\\u003c') + '\n</script>'
];
if (c.verification) head.push(meta('google-site-verification',c.verification));
if (c.ga4) {
  if (!/^G-[A-Z0-9]+$/.test(c.ga4)) throw new Error('Invalid GA4 ID');
  head.push(`<script async src="https://www.googletagmanager.com/gtag/js?id=${c.ga4}"></script>`,
    `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${c.ga4}');</script>`);
}
const wa = (label, message, classes) =>
  `<a class="${classes} wa-link" target="_blank" rel="noopener noreferrer" href="${escape(chat(message))}">${label} ↗</a>`;
const services = c.services.map(s => `<article class="service-card reveal">
  <div class="service-photo">${image(s.image,c.gallery.find(g=>g.src===s.image)?.caption || s.name,lazy)}<span>${escape(s.number)} / ${escape(s.category)}</span></div>
  <div class="service-info"><h3>${escape(s.name)}</h3><p>${escape(s.description)}</p>
  ${wa('Explore coaching','Hi! I’d like to ask about ' + s.name + '.','arrow-link')}</div>
</article>`);
const plans = c.plans.map(p => `<article class="plan reveal${p.popular?' popular':''}">
  ${p.popular?'<span class="popular-tag">MOST POPULAR</span>':''}<h3 class="plan-name">${escape(p.name)}</h3>
  <p class="price"><small>${escape(c.currency)}</small><strong class="price-value">${p.price.toLocaleString('en-IN')}</strong><span>${escape(p.period)}</span></p>
  <p class="plan-note">${escape(p.feeNote)}</p><ul>${p.features.map(f=>'<li>'+escape(f)+'</li>').join('')}</ul>
  ${wa('Choose this plan',p.message,'button')}
</article>`);
const values = {
  ...Object.fromEntries(Object.entries(c).filter(([,v])=>typeof v==='string').map(([k,v])=>[k,escape(v)])),
  seo:head.join('\n'), tel, chat:chat('Hi! I would like to join the studio.'),
  mapEmbed:'https://www.google.com/maps?q='+encodeURIComponent(c.mapQuery)+'&amp;output=embed',
  hero:image(c.photos.hero,'Training floor at ' + c.fullName,`class="hero-photo" fetchpriority="high" srcset="${escape(c.photos.heroSmall)} 840w, ${escape(c.photos.hero)} 1800w" sizes="100vw"`),
  ownerPhoto:c.photos.owner, before:c.progressPairs[0].before, after:c.progressPairs[0].after,
  beforeAlt:escape(c.progressPairs[0].beforeAlt), afterAlt:escape(c.progressPairs[0].afterAlt),
  year:new Date().getFullYear(), 'service-grid':services.join('\n'), plans:plans.join('\n'),
  'gallery-grid':c.gallery.map((g,i)=>`<button class="gallery-item gallery-${i%5} reveal" data-index="${i}" data-category="${escape(g.category)}" aria-label="View ${escape(g.caption)}">${image(g.src,g.caption,lazy)}<span>${escape(g.category)} <b>↗</b></span></button>`).join('\n'),
  'gallery-count':c.gallery.length+' PHOTOS','quote-text':escape(c.testimonials[0].quote),
  'quote-name':escape(c.testimonials[0].name),'quote-meta':escape(c.testimonials[0].meta),
  faq:c.faq.map((f,i)=>`<details id="faq-${i+1}"${i===0?' open':''}><summary>${escape(f.q)}<span aria-hidden="true">+</span></summary><div class="faq-answer"><p>${escape(f.a)}</p></div></details>`).join('\n'),
  hours:`<p class="hours-title">Opening hours · ${escape(openDays)}</p>` + c.sessions.map(s=>`<div><span>${escape(s.label)}</span><b>${session(s)}</b></div>`).join('') + '<p>'+escape(closed)+'</p>',
  hoursShort:[openDays,...c.sessions.map(session),closed].filter(Boolean).join('<br>'),
  timeOptions:[...c.sessions.map(s=>s.label+' · '+session(s)),'Flexible'].map(s=>'<option>'+escape(s)+'</option>').join(''),
  socials:c.socials.map(s=>`<a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.name)} ↗</a>`).join('')
};
const dimensions = JSON.parse(readFileSync(new URL('./image-sizes.json',import.meta.url),'utf8'));
let html = readFileSync('scripts/home.tpl','utf8').replace(/{{([\w-]+)}}/g, (_,key)=>{
  if (!(key in values)) throw new Error('Unknown template field ' + key);
  return values[key];
});
html = html.replace(/\\n<div class="developer-credit">.*?\\n<\/div>\\n(?=<a href="#home")/s, '\\n');
html = html.replace(/<img\b[^>]*\bsrc="([^"]+)"[^>]*>/g,(tag,src)=>{
  if (!dimensions[src]) throw new Error('Missing image dimensions for ' + src);
  const [w,h] = dimensions[src];
  return tag.slice(0,-1) + ` width="${w}" height="${h}">`;
}).replace(/(<a [^>]*data-message="([^"]+)"[^>]*)href="#contact"/g,
  (_,start,message)=>start+'target="_blank" rel="noopener noreferrer" href="'+escape(chat(message))+'"');
const outputs = {
  'index.html':html.trimEnd()+'\n',
  'robots.txt':'User-agent: *\nAllow: /\n\nSitemap: '+abs('sitemap.xml')+'\n',
  'sitemap.xml':'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>'+escape(c.siteUrl)+'</loc></url>\n</urlset>\n'
};
for (const [path,content] of Object.entries(outputs)) {
  if (process.argv.includes('--check')) {
    if (readFileSync(path,'utf8').replace(/\r\n/g,'\n') !== content.replace(/\r\n/g,'\n')) throw new Error('Regenerate '+path);
  } else writeFileSync(path,content);
}
