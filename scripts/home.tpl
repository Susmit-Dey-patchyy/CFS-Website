<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0b0d11">{{seo}}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&amp;family=Oswald:wght@400;500;600;700&amp;family=Space+Mono:wght@400;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/style.css">
<link rel="stylesheet" href="assets/css/typography.css">
<noscript>
<style>.intro,.menu,.contact-form{display:none!important}.reveal{opacity:1!important;transform:none!important;clip-path:none!important}</style>
</noscript>
</head>
<body>
<div class="intro" aria-hidden="true">
<span class="intro-mark">CFS</span>
<span class="intro-line">
</span>
</div>
<div class="progress" aria-hidden="true">
</div>
<header class="header">
<a class="brand" href="#home">
<img class="brand-logo" data-logo src="{{logo}}" alt="CrossFit Fitness Studio">
</a>
<button class="menu" type="button" aria-label="Open navigation" aria-expanded="false">&#9776;</button>
<nav class="nav" aria-label="Main navigation">
<a class="current" href="#home">Home</a>
<a href="#story">Our story</a>
<a href="#services">Training</a>
<a href="#gallery">Gallery</a>
<a href="#membership">Membership</a>
<a class="button button-small wa-link" data-message="Hi! I'd like to learn more about joining." href="#contact">Enquire on WhatsApp &#8599;</a>
</nav>
</header>
<main>
<section class="hero" id="home">{{hero}}<div class="hero-shade">
</div>
<div class="container hero-inner">
<p class="eyebrow">
<i>
</i>
<span data-gym="location">{{location}}</span>
</p>
<h1 class="reveal hero-title" data-type="words">{{fullName}}</h1>
<p class="hero-copy" data-gym="tagline">{{tagline}}</p>
<div class="actions">
<a class="button wa-link" data-message="Hi! I'd like to book a trial session." href="#contact">Book a trial on WhatsApp <b>&#8599;</b>
</a>
<a class="play-link" href="{{tel}}">Call the studio
</a>
</div>
<div class="hero-foot">
<span>01 / TRAIN WITH PURPOSE</span>
<span>BUILT BY EFFORT · SCROLL TO EXPLORE &#8595;</span>
</div>
</div>
<div class="hero-vertical">STRENGTH &middot; COMMUNITY &middot; PROGRESS</div>
</section>
<div class="ticker">
<div>
<span class="ticker-phrase">SHOW UP</span> <b>&#10035;</b> <span class="ticker-phrase outline">PUT IN THE WORK</span> <b>&#10035;</b> <span class="ticker-phrase">GET STRONGER</span> <b>&#10035;</b> <span class="ticker-phrase outline">NO SHORTCUTS</span> <b>&#10035;</b> <span class="ticker-phrase">ONE MORE REP</span> <b>&#10035;</b> <span class="ticker-phrase outline">TRAIN WITH PURPOSE</span> <b>&#10035;</b> <span class="ticker-phrase">EARN IT</span>
</div>
</div>
<section class="section story" id="story">
<div class="container story-grid">
<div class="story-image reveal">
<img src="{{ownerPhoto}}" alt="{{ownerName}}, founder and head coach" loading="lazy" decoding="async">
<span class="image-stamp">THE PEOPLE<br>MAKE THE PLACE</span>
</div>
<div class="story-copy reveal">
<p class="hook hook-secondary" data-hook="[PUT IN THE WORK](TRAIN WITH PURPOSE)" data-label="Put in the work. Train with purpose." aria-label="Put in the work. Train with purpose.">TRAIN WITH PURPOSE</p>
<p class="eyebrow">
<i>
</i>A note from the owner</p>
<h2>GOOD TRAINING.<br><span data-type="chars">GOOD PEOPLE.</span>
</h2>
<p data-gym="ownerStory">{{ownerStory}}</p>
<div class="owner">
<strong data-gym="ownerName">{{ownerName}}</strong>
<span data-gym="ownerTitle">{{ownerTitle}}</span>
</div>
<a class="arrow-link wa-link" data-message="Hi! I'd like to meet the CFS coaching team." href="#contact">Meet your coach <b>&#8599;</b>
</a>
</div>
</div>
</section>
<section class="section services" id="services">
<div class="container">
<div class="section-head reveal">
<div>
<p class="hook hook-secondary" data-hook="[SHOW UP](GET STRONGER)" data-label="Show up. Get stronger." aria-label="Show up. Get stronger.">GET STRONGER</p>
<p class="eyebrow">
<i>
</i>Train your way</p>
<h2>COACHING THAT<br><span data-type="chars">MEETS YOU HERE.</span>
</h2>
</div>
<p>Start with your goals. We will help you build a routine that fits your life and keeps you moving forward.</p>
</div>
<div class="service-grid" id="service-grid">{{service-grid}}</div>
</div>
</section>
<section class="compare" id="progress">
<div class="compare-copy reveal">
<p class="hook hook-primary" data-hook="DO[NOT] [QU]IT" data-label="Don't quit. Do it." aria-label="Don't quit. Do it.">DO IT</p>
<p class="eyebrow">
<i>
</i>Progress is personal</p>
<h2>YOUR NEXT<br><span data-type="chars">CHAPTER STARTS.</span>
</h2>
<p>Every strong habit starts somewhere. Make your starting point count.</p>
<a class="button wa-link" data-message="Hi! I'd like to discuss my fitness goals and book a trial." href="#contact">Start your journey &#8599;</a>
</div>
<div class="compare-box" id="compare" role="group" aria-label="Member progress photo comparison">
<img class="compare-after" src="{{after}}" data-photo="after" alt="{{afterAlt}}" loading="lazy" decoding="async">
<div class="compare-before">
<img src="{{before}}" data-photo="before" alt="{{beforeAlt}}" loading="lazy" decoding="async">
</div>
<span class="compare-label before-label" data-compare-label="before">2022</span>
<span class="compare-label after-label" data-compare-label="after">2025</span>
<input type="range" min="0" max="100" value="50" aria-label="Compare progress photos">
<span class="compare-handle" aria-hidden="true">&#8596;</span>
<div class="compare-pairs" role="group" aria-label="Select a member progress story">
<button type="button" class="active" data-progress-pair="0" aria-pressed="true">2022 - 2025</button>
<button type="button" data-progress-pair="1" aria-pressed="false">2021 - 2023</button>
<button type="button" data-progress-pair="2" aria-pressed="false">50 KG - 70 KG</button>
</div>
</div>
</section>
<section class="section gallery" id="gallery">
<div class="container">
<div class="section-head reveal">
<div>
<p class="eyebrow">
<i>
</i>Inside the studio</p>
<h2>BUILT FOR<br><span data-type="chars">THE WORK.</span>
</h2>
</div>
<p>Take a look around. This is where good habits and stronger days get built.</p>
</div>
<div class="filters" role="group" aria-label="Filter gallery">
<button class="filter active" type="button" data-filter="All">All</button>
<button class="filter" type="button" data-filter="Equipment">Equipment</button>
<button class="filter" type="button" data-filter="Training">Training</button>
<button class="filter" type="button" data-filter="Community">Community</button>
<span class="gallery-count reveal" id="gallery-count" aria-live="polite">{{gallery-count}}</span>
</div>
<div class="gallery-grid" id="gallery-grid">{{gallery-grid}}</div>
</div>
</section>
<section class="section testimonials" id="reviews">
<div class="container testimonial-layout">
<div class="reveal">
<p class="eyebrow">
<i>
</i>The CFS community</p>
<h2>REAL PEOPLE.<br><span data-type="chars">REAL PROGRESS.</span>
</h2>
<div class="review-badge">
<strong>6 REVIEWS</strong>
<span>Shared by the CFS community</span>
</div>
</div>
<div class="quote-card reveal">
<span class="quote-mark" aria-hidden="true">&ldquo;</span>
<p id="quote-text" aria-live="polite">{{quote-text}}</p>
<div class="quote-person">
<strong id="quote-name">{{quote-name}}</strong>
<span id="quote-meta">{{quote-meta}}</span>
</div>
<div class="quote-controls">
<button id="quote-prev" type="button" aria-label="Previous review">&#8592;</button>
<span id="quote-count">01 / 06</span>
<button id="quote-next" type="button" aria-label="Next review">&#8594;</button>
</div>
</div>
</div>
</section>
<section class="section membership" id="membership">
<div class="container">
<div class="section-head reveal">
<div>
<p class="hook hook-secondary" data-hook="[NO SHORTCUTS](EARN IT)" data-label="No shortcuts. Earn it." aria-label="No shortcuts. Earn it.">EARN IT</p>
<p class="eyebrow">
<i>
</i>Find your plan</p>
<h2>INVEST IN<br><span data-type="chars">YOURSELF.</span>
</h2>
</div>
<p>Simple options, expert guidance. Choose the commitment that works for you.</p>
</div>
<div class="plans" id="plans">{{plans}}</div>
<div class="faq-layout">
<div class="reveal">
<p class="eyebrow">
<i>
</i>Good to know</p>
<h2>QUESTIONS?<br><span data-type="chars">WE'RE HERE.</span>
</h2>
</div>
<div class="faq" id="faq">{{faq}}</div>
</div>
</div>
</section>
<section class="contact" id="contact">
<div class="container contact-layout">
<div class="contact-copy reveal">
<p class="eyebrow">
<i>
</i>Visit the studio</p>
<h2>LET'S GET<br><span data-type="chars">YOU STARTED.</span>
</h2>
<p>Tell us what you’re working toward. The CFS team will help you choose a good place to start and reply on WhatsApp.</p>
<div class="contact-links">
<a data-contact="phone" href="{{tel}}">Call {{phone}} <b>&#8599;</b>
</a>
<p data-gym="address">{{address}}</p>
</div>
<div class="hours" id="hours">{{hours}}</div>
<div class="socials" id="socials">{{socials}}</div>
</div>
<noscript>
<a href="{{chat}}">Message the studio on WhatsApp</a>
</noscript>
<form class="contact-form" id="enquiry">
<p class="form-title">LET'S PLAN YOUR TRAINING.</p>
<label for="visitor-name">Your name</label>
<input id="visitor-name" name="name" autocomplete="name" placeholder="Name" required>
<label for="goal">Your fitness goal</label>
<select id="goal" name="goal">
<option>Weight loss</option>
<option>Muscle gain</option>
<option>Strength</option>
<option>General fitness</option>
<option>Other</option>
</select>
<label for="time">Preferred training time</label>
<select id="time" name="time">{{timeOptions}}</select>
<label for="note">Anything else? <small>Optional</small>
</label>
<textarea id="note" name="note" rows="3" placeholder="Tell us what you have in mind">
</textarea>
<button class="button" type="submit">Continue on WhatsApp <b>&#8599;</b>
</button>
<small class="form-note">Your enquiry opens a WhatsApp chat with the studio.</small>
</form>
</div>
<div class="map container">
<iframe title="Map showing the gym location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="{{mapEmbed}}" data-map>
</iframe>
<a class="map-directions" data-directions href="{{mapLink}}">Get directions &#8599;</a>
</div>
</section>
<nav class="mobile-actions" aria-label="Contact the studio">
<a class="wa-link" data-message="I would like to book a trial session." href="#contact">WhatsApp the studio</a>
<a href="{{tel}}">Call the studio</a>
</nav>
</main>
<footer class="footer">
<div class="container footer-main">
<div>
<a class="brand" href="#home">
<img class="brand-logo" data-logo src="{{logo}}" alt="CrossFit Fitness Studio">
</a>
<p data-gym="tagline">{{tagline}}</p>
</div>
<div>
<b>EXPLORE</b>
<a href="#story">Our story</a>
<a href="#services">Training</a>
<a href="#gallery">Gallery</a>
<a href="#membership">Membership</a>
</div>
<div>
<b>HOURS</b>
<p data-gym="hoursShort">{{hoursShort}}</p>
</div>
<div>
<b>LET'S TALK</b>
<a data-contact="phone" href="{{tel}}">Call the studio</a>
<a class="wa-link" data-message="I’d like to learn more about joining." href="#contact">WhatsApp</a>
<a href="#contact">Contact</a>
</div>
</div>
<div class="container footer-bottom">
<span>&copy; <span id="year">{{year}}</span> <span data-gym="fullName">{{fullName}}</span>. Train with purpose.</span>
<div class="developer-credit">
<div class="developer-credit-copy">
<span class="developer-kicker">Website designed &amp; built by</span>
<strong data-developer-name>Susmit Dey</strong>
</div>
<div class="developer-actions">
<a class="developer-action" data-developer="phone" href="tel:+919007801474" aria-label="Call Susmit Dey">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M5 3h3l2 5-2 1.5a15 15 0 0 0 6.5 6.5L16 14l5 2v3c0 1-1 2-3 2C10 20 4 14 3 6c0-2 1-3 2-3Z"/>
</svg>
<span>Call</span>
</a>
<a class="developer-action" data-developer="whatsapp" href="https://wa.me/919007801474" target="_blank" rel="noopener noreferrer" aria-label="Message Susmit Dey on WhatsApp">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M20 11.5a8.3 8.3 0 0 1-12.3 7.2L4 20l1.3-3.5A8.3 8.3 0 1 1 20 11.5Z"/>
<path d="M9 8.5c.4 2.8 2 4.6 4.8 5.5l1.1-1.2 2 .9c-.2 1.1-.9 1.8-2.2 1.8-3.8-.2-7.2-3.6-7.4-7.4 0-1.3.7-2 1.8-2.2l.9 2L9 8.5Z"/>
</svg>
<span>WhatsApp</span>
</a>
<a class="developer-action" data-developer="email" href="mailto:susmitdey047@gmail.com" aria-label="Email Susmit Dey">
<svg viewBox="0 0 24 24" aria-hidden="true">
<rect x="3" y="5" width="18" height="14" rx="2"/>
<path d="m4 7 8 6 8-6"/>
</svg>
<span>Email</span>
</a>
</div>
</div>
<a href="#home">Back to top &#8593;</a>
</div>
</footer>
<a class="floating-wa" data-message="Hi! I'd like to learn more about joining." href="#contact" aria-label="Enquire on WhatsApp">
<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
<path class="whatsapp-mark-ring" d="M16 3.5A12 12 0 0 0 5.6 21.48L4 28l6.68-1.72A12 12 0 1 0 16 3.5Z"/>
<path class="whatsapp-mark-phone" d="M10.2 9.2c-.4-.7-1.1-.8-1.6-.4l-.8.7c-.7.7-.6 2.1.1 3.8 1.5 1.4 3.5 2.7 5.1 3.2 1.5.5 2.7.2 3.2-.5l.6-.9-.4-1.5-2.5-1.8-1.3 0-1.2 1a10.9 10.9 0 0 1-4.4-4.4l1-1.2z"/>
</svg>
</a>
<dialog class="lightbox" id="lightbox">
<button class="lightbox-close" type="button" aria-label="Close gallery">&times;</button>
<button class="lightbox-prev" type="button" aria-label="Previous photo">&#8592;</button>
<figure>
<img alt="">
<figcaption>
</figcaption>
</figure>
<button class="lightbox-next" type="button" aria-label="Next photo">&#8594;</button>
</dialog>
<script src="assets/js/config.js">
</script>
<script src="assets/js/script.js" defer>
</script>
<script src="assets/js/typography.js" defer>
</script>
</body>
</html>
