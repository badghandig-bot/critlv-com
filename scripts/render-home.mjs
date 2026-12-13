import {home, services} from './residential.mjs';
const origin = 'https://critnetworking.com';
const safe = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const phone = '<a class="phone" href="tel:+17543480736">(754) 348-0736</a>';
const button = '<a class="primary" href="#contact">Request a quote <span aria-hidden="true">↗</span></a>';
const brand = `<a class="brand" href="/" aria-label="CRIT Networking home"><img src="/assets/favicon.svg" alt="" width="42" height="42"><span>CRIT<small>NETWORKING</small></span></a>`;
export function links(page) {
  return services.filter(s=>s!==page).map(s=>`<a href="/${s.slug}"><svg width="30" height="30" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="${s.icon}"/></svg><span><strong>${s.name}</strong>${s.summary}</span><b aria-hidden="true">↗</b></a>`).join('\n');
}
export function quote(page, standalone=false) {
  return `<section id="contact" class="quote"><div class="wrap pair">
    <div class="guide"><p class="eyebrow">${standalone?'CRIT Networking · Raleigh, NC':'Residential service'}</p>
      <${standalone?'h1':'h2'}>Request a quote</${standalone?'h1':'h2'}>
      <p>We’ll review your request and contact you to confirm the work, pricing and a time that fits.</p>
      <h3>What helps us quote</h3>
      <ul>${page.tips.map(t=>`<li>${t}</li>`).join('')}</ul>
      <p class="help">Prefer to talk? Call ${phone}.</p>
    </div>
    <div class="form-box">
    <form id="lead-form" method="post" action="https://app.critlv.com/api/leads" enctype="multipart/form-data">
      <div class="row">
        <label>Service<select name="service" required>
          <option value="" disabled ${!page.key?'selected':''}>Choose a service</option>
          ${services.map(s=>`<option value="${s.key}" ${s.key===page.key?'selected':''}>${s.name}</option>`).join('')}
          <option value="other">Other or unsure</option>
        </select></label>
        <label>ZIP code<input name="projectPostalCode" autocomplete="postal-code" required inputmode="numeric" pattern="[0-9]{5}" maxlength="5" placeholder="5 digits"></label>
      </div>
      <label>When are you available?<input name="availability" required minlength="2" maxlength="240" placeholder="e.g. Weekdays after 3 pm or Saturday morning"></label>
      <label>Project details <small>(optional)</small><textarea name="description" rows="3" maxlength="3000" placeholder="Which room, what’s already there and what would you like to change?"></textarea></label>
      <div class="upload"><label for="images"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/></svg> Add photos <small>(optional)</small></label>
        <input id="images" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby="file-help" multiple>
      </div>
      <div id="thumbs"></div>
      <small id="file-help">Up to 3 JPG, PNG or WebP images, 15 MB each. Keep passwords, QR codes and personal documents out of view.</small>
      <p id="file-alert" role="alert"></p>
      <div class="row">
        <label>Full name<input name="name" minlength="2" maxlength="200" required autocomplete="name"></label>
        <label>Phone<input name="phone" type="tel" required maxlength="40" autocomplete="tel"></label>
      </div>
      <label>Email<input name="email" type="email" required maxlength="320" autocomplete="email"></label>
      <input name="website" type="text" class="trap" autocomplete="off" aria-hidden="true" tabindex="-1">
      <p id="lead-error" role="alert" tabindex="-1"></p>
      <button class="primary" id="send" type="submit" disabled>Send quote request <span aria-hidden="true">→</span></button>
      <noscript>Enable JavaScript to attach photos and send a quote, or call ${phone}.</noscript>
      <small>By submitting, you agree that CRIT can contact you about this request. This does not book an appointment. ${standalone?'We use your details and photos to review your project.':'<a href="/privacy">Privacy</a>'}</small>
    </form>
    <div id="received" hidden tabindex="-1" role="status"><p class="eyebrow">Request received</p><h2>Thank you.</h2><p>Our team will contact you about the work and your preferred time. If your availability changes, call ${phone}.</p></div>
    </div>
  </div></section>`;
}

export function render(page) {
  const hub = page===home;
  const url = origin+'/'+page.slug;
  const title = safe(page.title)+' | CRIT Networking';
  const desc = safe(page.description);
  const crumbs = [{name:'Home',slug:''},home,...(hub?[]:[page])];
  const provider = {'@type':'LocalBusiness','@id':origin+'/#business',name:'CRIT Networking',url:origin+'/',telephone:'+1-754-348-0736',email:'critnetworking@gmail.com'};
  const graph = {'@context':'https://schema.org','@graph':[
    {'@type':'Service','@id':url+'#service',name:page.title,serviceType:page.name,url,description:page.description,provider,
      areaServed:[{'@type':'City',name:'Raleigh, NC'},{'@type':'AdministrativeArea',name:'Wake County, NC'}],
      ...(hub?{hasOfferCatalog:{'@type':'OfferCatalog',name:'Home networking services',itemListElement:services.map(s=>({'@type':'Offer',itemOffered:{'@type':'Service',name:s.name,url:origin+'/'+s.slug}}))}}:{})},
    {'@type':'BreadcrumbList',itemListElement:crumbs.map((c,i)=>({'@type':'ListItem',position:i+1,name:c.name,item:origin+'/'+c.slug}))}
  ]};
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${title}">
<meta property="og:site_name" content="CRIT Networking">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${origin}/assets/projects/new-construction-cabling.jpg">
<meta property="og:image:alt" content="Cat6 cabling during a CRIT Networking installation">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&amp;family=Inter:wght@400;500;600&amp;display=swap">
<link rel="stylesheet" href="/assets/residential.css">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
<script defer src="/assets/analytics-config.js"></script>
<script defer src="/assets/analytics.js"></script>
<script defer src="/assets/residential.js"></script>
</head><body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap bar">${brand}
<nav aria-label="Main"><a href="/residential" ${hub?'aria-current="page"':''}>Residential</a><a href="/what-we-offer">All services</a><a href="/#projects">Our work</a></nav>${phone}${button}</div></header>
<main id="main">
<section class="intro"><div class="wrap">
<nav class="crumb" aria-label="Breadcrumb">${crumbs.map((c,i)=>i===crumbs.length-1?`<span aria-current="page">${c.name}</span>`:`<a href="/${c.slug}">${c.name}</a>`).join(' <span aria-hidden="true">/</span> ')}</nav>
<div class="hero">
<div><p class="eyebrow"><span aria-hidden="true"></span> Raleigh &amp; Wake County, NC</p><h1>${page.heading} <em>${page.accent}</em></h1>
<p class="intro-text">${page.intro}</p>
<div class="actions">${button}<a href="${hub?'#services':'#scope'}">${hub?'Explore services':'What’s involved'} <span aria-hidden="true">↓</span></a></div></div>
<img class="plan" fetchpriority="high" src="/assets/home-network.svg" alt="Home network diagram showing wired devices and Wi-Fi coverage" width="650" height="500">
</div></div></section>
${hub?serviceList(page):`<section class="spaced wrap pair" id="scope"><div><p class="eyebrow">${page.name}</p><h2>${page.detail}</h2></div><div>${page.paragraphs.map(p=>`<p>${p}</p>`).join('')}</div></section>`}
${quote(page)}
<section class="spaced wrap pair faq"><div><p class="eyebrow">Before you book</p><h2>Common questions</h2></div>
<div>${page.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
${hub?'':serviceList(page)}
<section class="area"><div class="wrap pair"><h2>Serving Wake County</h2><p>We work in Raleigh, Cary, Apex, Morrisville, Garner, Wake Forest, Holly Springs, Fuquay-Varina and Knightdale. Outside these towns? ${phone} is the best number to check your ZIP code.<br><a style="text-decoration:underline;text-underline-offset:4px" href="/network-services-raleigh">Compare home and business network services in Raleigh</a></p></div></section>
</main>
<footer><div class="wrap bar">${brand}<a href="mailto:critnetworking@gmail.com">critnetworking@gmail.com</a><a href="/privacy">Privacy</a><button type="button" data-crit-privacy>Analytics preferences</button><a href="#contact">Request a quote ↑</a></div></footer>
</body></html>`;
}
function serviceList(page){
  return `<section id="services" class="spaced wrap"><p class="eyebrow">Residential services</p><h2>${page===home?'What do you need help with?':'More ways we can help'}</h2><div class="service-list">${links(page)}</div></section>`;
}
