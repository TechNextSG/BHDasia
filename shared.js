window.__bhd960=["card-art-of-conscious-rest.webp", "card-body-in-the-room.webp", "card-breath-as-medicine.webp", "card-bucharest-module1.webp", "card-certification-2027.webp", "card-event-lisbon-module1.webp", "card-feminine-masculine.webp", "card-internal-alchemy.webp", "card-nervous-system.webp", "card-shaking-online.webp", "card-shaking-to-shaping-sep3.webp", "card-shaking-to-shaping.webp", "card-transform-practice.webp", "event-art-of-conscious-rest.webp", "event-body-in-the-room.webp", "event-bucharest-module1.webp", "event-cert-2027-foundational.webp", "event-cert-2027-growth.webp", "event-cert-2027-refresher.webp", "event-cert-2027.webp", "event-feminine-masculine.webp", "event-internal-alchemy.webp", "event-intro-tre-singapore-2027.webp?v=20261204i", "event-intro-internal-alchemy-singapore-2027.webp", "event-lisbon-certification.webp", "event-lisbon-module1.webp", "event-module1.webp", "event-module2.webp", "event-shaking-oct8.webp", "event-shaking-shaping.webp", "event-shaking-to-shaping-singapore.webp?v=20261205s", "event-tre-scotland-online.webp"];
/* calm mode (owner 8 Nov 2026: smoother, no glow/tilt/spotlight/auto-advance; only the home hero animates) */
window.BHD_CALM = true;

/* welcome intro v2 (owner 8 Nov 2026: highly animated). ~1 s since the 6 Dec 2026 speed pass (was ~2.6 s), once per visit, click/key skips,
   reduced motion never sees it (head snippet decides). Gold motes stream in, ripples pulse, a hairline ring draws,
   the BHD mark rises through a mask, "BHD Asia" lifts letter by letter, the tagline follows, then an iris closes
   onto the page while the hero plays. */
(function () {
  var d = document.documentElement; if (!d.classList.contains('intro-on')) return;
  clearTimeout(window.__bhdIntroT);   /* the head snippet's 2 s safety net: from here the intro itself ends intro-on */
  try { sessionStorage.setItem('bhdIntro', '1'); } catch (e) {}
  var o = document.createElement('div'); o.id = 'bhd-intro'; o.setAttribute('aria-hidden', 'true');
  var motes = '', N = window.innerWidth < 600 ? 18 : 30;
  for (var i = 0; i < N; i++) {
    var a = Math.random() * 6.283, r = 46 + Math.random() * 30;
    motes += '<i class="bi-m" style="--x:' + (Math.cos(a) * r).toFixed(1) + 'vmax;--y:' + (Math.sin(a) * r).toFixed(1) + 'vmax;--d:' +
      (Math.random() * .2).toFixed(2) + 's;--s:' + (Math.random() * 3 + 2).toFixed(1) + 'px"></i>';
  }
  var word = function (t, cls, start) {
    return t.split('').map(function (c, k) { return '<span class="' + cls + '" style="--k:' + (start + k) + '">' + (c === ' ' ? '&nbsp;' : c) + '</span>'; }).join('');
  };
  var tag = 'Highlight, Enhance and Appreciate Human in Business.'.split(' ').map(function (w, k) {
    return '<span style="--k:' + k + '">' + w + '</span>'; }).join(' ');
  o.innerHTML = '<div class="bi-glow"></div><div class="bi-motes">' + motes + '</div>' +
    '<div class="bi-stage"><i class="bi-rip"></i><i class="bi-rip"></i><i class="bi-rip"></i>' +
    '<svg class="bi-art" viewBox="0 0 240 240"><circle class="bi-c1" cx="120" cy="120" r="108" pathLength="1"/>' +
    '<circle class="bi-c2" cx="120" cy="120" r="92"/><circle class="bi-dot" cx="120" cy="12" r="3.5"/></svg>' +
    '<span class="bi-mask"><img class="bi-logo" src="/bhd-logo.webp" alt="" width="96" height="96"></span></div>' +
    '<p class="bi-word">' + word('BHD', 'bi-l', 0) + '<span class="bi-gap"></span>' + word('Asia', 'bi-l bi-l2', 3) + '</p>' +
    '<p class="bi-tag">' + tag + '</p><i class="bi-bar"></i>';
  document.body.appendChild(o);
  requestAnimationFrame(function () { requestAnimationFrame(function () { o.classList.add('bi-go'); }); });
  var done = false;
  function out() {
    if (done) return; done = true; o.classList.add('bi-out'); d.classList.remove('intro-on');
    setTimeout(function () { o.remove(); }, 600);
  }
  setTimeout(out, 1000);
  o.addEventListener('click', out); document.addEventListener('keydown', out, { once: true });
})();
/* clean URLs: someone who lands on /about.html sees /about (index.html -> /) */
(function () {
  var p = location.pathname;
  if (!/\.html$/i.test(p) || /\/(google[^/]*|404)\.html$/i.test(p)) return;
  var c = p.replace(/(^|\/)index\.html$/i, '$1').replace(/\.html$/i, '');
  try { history.replaceState(history.state, '', c + location.search + location.hash); } catch (e) {}
})();
(function(){
  document.documentElement.classList.add('js');
  // Skip-to-content link (accessibility)
  var skip = document.createElement('a');
  skip.href = '#et-main-area';
  skip.className = 'skip-link';
  skip.textContent = 'Skip to content';
  document.body.insertBefore(skip, document.body.firstChild);

  // Header scroll: shadow + auto-hide on scroll down, reveal on scroll up
  var header = document.getElementById('main-header');
  var lastY = window.scrollY;
  function updateHeader(){
    var y = window.scrollY;
    if(y > 10){ header.classList.add('et-fixed-header'); }
    else { header.classList.remove('et-fixed-header'); }
    if(document.body.classList.contains('mobile-nav-open')){
      header.classList.remove('header-hidden');
      lastY = y; return;
    }
    if(y > 180 && y > lastY + 4){
      header.classList.add('header-hidden');
    } else if(y < lastY - 4 || y <= 10){
      header.classList.remove('header-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', updateHeader, {passive:true});
  updateHeader();

  // Hamburger toggle with aria-expanded
  var hamburgerBtn = document.getElementById('mobile-menu-btn');
  if(hamburgerBtn){
    hamburgerBtn.addEventListener('click', function(){
      var isOpen = document.body.classList.toggle('mobile-nav-open');
      this.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      this.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
  }

  // Close mobile nav on link click
  document.querySelectorAll('#top-menu a').forEach(function(a){
    a.addEventListener('click', function(){
      document.body.classList.remove('mobile-nav-open');
      if(hamburgerBtn){
        hamburgerBtn.setAttribute('aria-expanded','false');
        hamburgerBtn.setAttribute('aria-label','Open navigation');
      }
    });
  });

  // Scroll-reveal — animate sections into view
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var srSelectors = [
    '.pillar-card','.partner-card','.event-card','.value-card',
    '.service-category','.coaching-package','.team-card','.team-member',
    '.interview-grid','.stats-bar','.countdown-section',
    '.et_pb_section','.et_pb_section_grey',
    '.featured-wrap','.isabelle-section','.contact-grid',
    '.section-head','.page-intro','.mission-card',
    '.newsletter-section','.blurb-item','.clients-section',
  ];
  if(!prefersReducedMotion){
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    },{threshold:0.08,rootMargin:'0px 0px -40px 0px'});
    srSelectors.forEach(function(sel){
      document.querySelectorAll(sel).forEach(function(el,i){
        el.classList.add('sr');
        if(i<4) el.classList.add('sr-d'+(i+1));
        observer.observe(el);
      });
    });
  }

  // Safety net: never leave content invisible if the observer stalls (hidden tab, zoom, extension)
  setTimeout(function(){
    document.querySelectorAll('.sr:not(.visible)').forEach(function(el){ el.classList.add('visible'); });
  }, 1400);

  // Parallax — disable on mobile or when user prefers reduced motion
  var isMobile = window.matchMedia('(max-width:980px)').matches;
  var parallaxBg = document.getElementById('parallax-bg');
  if(parallaxBg && !prefersReducedMotion && !isMobile){
    window.addEventListener('scroll', function(){
      parallaxBg.style.transform = 'translateY(' + (window.scrollY * .28) + 'px)';
    }, {passive:true});
  }
})();

/* ── Floating WhatsApp button + website-aware assistant ─────── */
(function(){
  var WA = 'https://wa.me/818065151778?text=' + encodeURIComponent("Hi BHD Asia, I'd like to know more about your services.");

  // Suggestion pool — rotates randomly so repeats are minimised
  var ALL_SUG = [
    'What services do you offer?',
    'TRE™ workshops',
    'Pricing & packages',
    'Upcoming events',
    'How to book a session',
    'About BHD Asia',
    'Who is Isabelle?',
    'Stress & burnout support',
    'Tell me about coaching',
    'Conflict resolution',
    'Partner organisations',
    'Is there online support?',
    'How does it work?',
    'Where are you located?'
  ];
  var usedSug = [];

  function freshSuggestions(){
    var available = ALL_SUG.filter(function(s){ return usedSug.indexOf(s) === -1; });
    if(available.length < 5){ usedSug = []; available = ALL_SUG.slice(); }
    for(var i = available.length - 1; i > 0; i--){
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = available[i]; available[i] = available[j]; available[j] = tmp;
    }
    var picked = available.slice(0, 5);
    picked.forEach(function(s){ usedSug.push(s); });
    return picked;
  }

  // Knowledge base — single-word exact matches first, then broader topic patterns
  var KB = [

    {
      re:/(scotland|vicki|online module ?1|module ?1 online|18.?20 june)/,
      a:"<strong>TRE™ Module 1 ONLINE with TRE Scotland</strong> runs online (UK time) on 18–20 June 2027, led by Isabelle Claus Teixeira with TRE Scotland. It carries 21 ICF CCEUs and is limited to 15 participants. Early bird £488 until 31 May 2027, then £589. Personal TRE™ sessions are not included and can be added at £85 each.",
      btns:[{t:'Event Details',u:'event-tre-module1-online-scotland'},{t:'Register',u:'event-tre-module1-online-scotland#register'}]
    },
    {
      re:/(shaking|shaping|tre for coaches)/,
      a:"<strong>Shaking to Shaping — TRE™ for Coaches</strong> is an ICF-accredited 3-hour in-person workshop in Singapore, in collaboration with Simba Stenqvist, led by Global TRE™ Certifying Trainers Isabelle Claus Teixeira and Simba Stenqvist. 3 ICF CCEs (1.5 Resource Development + 1.5 Core Competencies). Three dates, same workshop: Wednesday 24 February, Wednesday 30 June or Tuesday 2 November 2027, 7–10PM Singapore time. S$149 per session; S$99 for Discounted price (with a discount code). TRE™ personal sessions are not included and can be added at S$180 each.",
      btns:[{t:'Event Details',u:'event-shaking-to-shaping-singapore'},{t:'Register',u:'event-shaking-to-shaping-singapore#register'}]
    },
    {
      re:/(lisbon|lisboa|portugal)/,
      a:"<strong>TRE™ in Lisboa, Portugal (2027)</strong>, led by Isabelle Claus Teixeira: ICF-accredited <strong>Module 1</strong> on 28–30 May 2027 (the 21 ICF CCEUs need the additional 4-hour Self-Care & Presence for Coaches session on 30 May, 14:00–18:00), from €739 early bird until 31 March 2027, then €799. The full <strong>TRE™ Certification — Lisboa 2027</strong> (Module 1 28–30 May, Module 2 1–4 June, Module 3 22–24 October): €2,949 early bird paid in full until 31 March 2027, regular €3,499, or 3 instalments. Only 25 places.",
      btns:[{t:'Module 1 Lisbon',u:'event-tre-module1-lisbon'},{t:'Full Certification',u:'event-tre-certification-lisbon'}]
    },
    {
      re:/(internal alchemy|alchemy)/,
      a:"<strong>Introduction to Internal Alchemy</strong> is an evening workshop in Singapore led by its creator, Simba Stenqvist, with Isabelle Claus Teixeira. Internal Alchemy draws breathwork, fascial release, grounding and tremor work together to support the nervous system where tension is held. One date: Thursday 25 February 2027, 7–9PM Singapore time, at Untangled Minds, 37 Lorong 23 Geylang, #02-05, Yu Li Industrial Building, Singapore 388371. Normal price S$88, or S$66 with a discount code.",
      btns:[{t:'Event Details',u:'event-intro-internal-alchemy-singapore-2027'},{t:'Register',u:'https://calendly.com/bhdasia/registration-intro-to-tre-sg'}]
    },
    {
      re:/(intro(duction)? (to )?tre|tre thailand)/,
      a:"<strong>Introduction to TRE™</strong> is a 2-hour in-person workshop for the general public in Singapore, in collaboration with TRE Thailand and Simba Stenqvist, led by Global TRE™ Certifying Trainers Isabelle Claus Teixeira and Simba Stenqvist. One date: Tuesday 23 February 2027, 7–9PM Singapore time, at Untangled Minds, 37 Lorong 23 Geylang, #02-05, Yu Li Industrial Building, Singapore 388371. Normal price S$88, or S$66 with a discount code. TRE™ personal sessions are not included and can be added at S$180 each.",
      btns:[{t:'Event Details',u:'event-intro-tre-singapore-2027'},{t:'Register',u:'https://calendly.com/bhdasia/registration-intro-to-tre-sg'}]
    },

    // ── Single-word / short exact-match handlers ──────────────
    {
      re:/^how$/,
      a:"Happy to help! Are you asking about <strong>how to book</strong>, <strong>how our sessions work</strong>, or <strong>how much it costs</strong>? Tap a topic below or just type.",
      btns:[{t:'How to book',u:'/#book'},{t:'Pricing',u:'services'},{t:'Our Approach',u:'about'}]
    },
    {
      re:/^(who|whose)$/,
      a:"We're <strong>BHD Asia</strong> (Business and Human Development Consulting Pte Ltd) — led by <strong>Isabelle Claus Teixeira</strong>, 30+ years in HR &amp; coaching.",
      btns:[{t:'Meet the Team',u:'about'},{t:'About Isabelle',u:'isabelle'}]
    },
    {
      re:/^what$/,
      a:"We offer <strong>Organisation Development</strong>, <strong>Resilience Building</strong> (incl. TRE™), and <strong>Individual Coaching</strong>. What area interests you?",
      btns:[{t:'All Services',u:'services'},{t:'TRE™ Workshops',u:'events'}]
    },
    {
      re:/^why$/,
      a:"<strong>Why BHD Asia?</strong> We co-design bespoke solutions — not off-the-shelf programmes. 30+ years across 9 countries, blending executive coaching, somatic methods, and real HR expertise.",
      btns:[{t:'Our Story',u:'about'},{t:'Book a free call',u:'/#book'}]
    },
    {
      re:/^(help|\?+|start|menu|topics?|options?)$/,
      a:"Here's what I can help with:<br>• <strong>Services</strong> — what we offer<br>• <strong>TRE™ workshops</strong> — dates &amp; pricing<br>• <strong>Coaching</strong> — executive &amp; career<br>• <strong>Events</strong> — upcoming workshops<br>• <strong>Team</strong> — about Isabelle<br>• <strong>Location &amp; online</strong> — where we work<br>• <strong>Contact</strong> — how to reach us<br><br>Just type any topic!",
      btns:[{t:'Services',u:'services'},{t:'Events',u:'events'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/^(yes|yeah|yep|yup|ok|okay|sure|go ahead|sounds good)$/,
      a:"Great! What would you like to know? Ask about our <strong>services</strong>, <strong>pricing</strong>, <strong>TRE™ workshops</strong>, or how to <strong>book a session</strong>.",
      btns:[{t:'Services',u:'services'},{t:'Events',u:'events'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/^(no|nope|nah|not now|later)$/,
      a:"No problem at all! Feel free to come back anytime. You can always reach us at <span>bonjour&#64;bhd<span style='display:none'>-no-spam</span>asia&#46;com</span>.",
      btns:[]
    },

    // ── Topic handlers ────────────────────────────────────────
    {
      re:/(service|services|offer|offering|programme|programs?|help with|what do you|what you do|specialise|specialize|expertise|capabilities?|solutions?)/,
      a:"We focus on three areas: <strong>Organisation Development</strong>, <strong>Resilience Building</strong> (TRE™, somatic coaching, stress &amp; burnout), and <strong>Individual Development</strong> (executive, career &amp; transition coaching). Each solution is co-designed with you.",
      btns:[{t:'View All Services',u:'services'},{t:'Book a free call',u:'/#book'}]
    },
    {
      re:/(\btre\b|tension|trauma|somatic|tremor|neurogenic|releasing exercise|nervous system|body.?based|bodywork)/,
      a:"<strong>TRE™ (Tension &amp; Trauma Releasing Exercises)</strong> is a neurogenic method that helps the body release deep muscle tension and stress without detailed discussion of past events. We run open workshops — Module 1 (personal use) and Modules 2/3 (provider certification).",
      btns:[{t:'See TRE™ Events',u:'events'},{t:'Ask Isabelle about TRE™',u:'/#book'}]
    },
    {
      re:/(event|events|workshop|workshops|upcoming|module|when|next date|schedule|calendar|dates?|availability|timetable|course|training|certif)/,
      a:"Coming up: <strong>The Body in the Room</strong> with Aun Ali (online, 25 Nov 2026), <strong>Breath as a medicine</strong> with Ania Zielińska (online, 15 Dec 2026), <strong>The Art of Conscious Rest</strong> with Olga Titkova (online, 24 Jan 2027), <strong>Introduction to TRE™</strong> and <strong>Shaking to Shaping — TRE™ for Coaches</strong> in Singapore (from 23 and 24 Feb 2027), the <strong>2027 Singapore TRE™ Provider Certification</strong> (Module 1 on 24–25 Apr 2027, early bird until 31 Mar 2027), <strong>TRE™ Module 1 in Lisbon</strong> (28–30 May 2027) and <strong>TRE™ Module 1 ONLINE with TRE Scotland</strong> (18–20 Jun 2027). The 2026 Singapore certification intake is closed.",
      btns:[{t:'View All Events',u:'events'},{t:'2027 Certification',u:'event-certification-2027'}]
    },
    {
      re:/(coach\w*[^.?!]{0,40}(cost|price|pric|fee|how much|rate|package))|((cost|price|pric|fee|how much|rate)[^.?!]{0,40}coach)/,
      a:"Our <strong>Corporate Coaching Package starts from SGD 6,000</strong> for eight one-on-one sessions, including an initial diagnostic and a follow-up review. Other programmes are priced to the engagement after a free discovery call.",
      btns:[{t:'Book a discovery call',u:'/#book'},{t:'Coaching packages',u:'services#packages'}]
    },
    {
      re:/(book|booking|appointment|discovery|free call|book a call|schedule a call|consult|get started|next step|1.?on.?1|one.?on.?one)/,
      a:"The first step is a <strong>free 30-minute discovery call with Isabelle</strong>. Leave your details in the booking form and we reply within one business day, or pick a time straight away.",
      btns:[{t:'Book a discovery call',u:'/#book'},{t:'Pick a time now',u:'https://calendly.com/bhdasia/30min'}]
    },
    {
      re:/(partner|affiliat|accredit|network|\bicf\b|glocoach|coaching solution|stakeholder cent|member of)/,
      a:"Isabelle and BHD Asia work with the <strong>ICF</strong> (certified member), <strong>GloCoach</strong>, <strong>The Coaching Solution</strong> (UK), <strong>Stakeholder Centered Coaching</strong> (Marshall Goldsmith method), the TRE&trade; networks in France and Iberoam&eacute;rica, <strong>TRE&trade; for All</strong>, and sister brands Living with the Spirit, Languages &agrave; Gogo and Brainz Magazine.",
      btns:[{t:'Partners & affiliations',u:'about#partners'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/(price|pricing|cost|fee|how much|rate|sgd|dollar|package|invest|money|budget|afford|pay|payment)/,
      a:"Executive coaching: the <strong>Corporate Coaching Package starts from SGD 6,000</strong> for eight sessions. TRE&trade; certification: the 2026 intake is closed. The <strong>2027 Singapore cohort</strong> opens with Module 1 on 24–25 April 2027, co-taught by Isabelle Claus Teixeira and Simba Stenqvist, with <strong>early-bird pricing until 31 March 2027</strong>: Growth Package S$5,888, Foundational Package S$4,888 and Refresher Packages from S$2,200 (regular prices S$6,888, S$5,888 and from S$2,900). Card charges are added on top of every instalment; payment is by credit card only. You can also pay the full package price at registration instead of three instalments. Our 8-week individual coaching package is <strong>SGD 2,200</strong>. Group and corporate rates on request.",
      btns:[{t:'Full Pricing',u:'services'},{t:'Get a quote on a call',u:'/#book'}]
    },
    {
      re:/(contact|email|phone|call|reach|whatsapp|enquire|inquire|message|get in touch|speak|talk|connect)/,
      a:"You can reach us by email at <span>bonjour&#64;bhd<span style='display:none'>-no-spam</span>asia&#46;com</span>, call or WhatsApp <strong>+81 80 6515 1778</strong>, or fill in our online contact form.",
      btns:[{t:'Book a discovery call',u:'/#book'},{t:'Contact page',u:'contact'}]
    },
    {
      re:/(location|where|address|office|located|based|singapore|raffles|online|virtual|remote|in.?person|hybrid)/,
      a:"Based at <strong>50 Raffles Place, Singapore Land Tower #30-00, Singapore 048623</strong>. We also work remotely with clients across Asia Pacific, Japan, Europe, and beyond.",
      btns:[{t:'Book a discovery call',u:'/#book'},{t:'About BHD Asia',u:'about'}]
    },
    {
      re:/(isabelle|founder|who runs|co.?founder|director|team|staff|people|credentials?|qualif)/,
      a:"<strong>Isabelle Claus Teixeira</strong> is our Co-Founder and Director: 30+ years of senior HR leadership across 9 countries, certified leadership coach since 2012 with 1,800+ coaching hours, and a Global TRE™ Certifying Trainer.",
      btns:[{t:'Meet Isabelle',u:'isabelle'},{t:'Our Team',u:'about#team'}]
    },
    {
      re:/(resilience|resilient|stress|burnout|burn.?out|anxiety|overwhelm|wellbeing|well.?being|mental.?health|pressure|fatigue|exhaust|psychological.?safety)/,
      a:"Our <strong>Resilience Building</strong> programmes include TRE™ (neurogenic stress release), somatic coaching, burnout prevention, stress management, and psychological safety workshops.",
      btns:[{t:'Resilience Services',u:'services'},{t:'TRE™ Events',u:'events'}]
    },
    {
      re:/(hr|human.?resource|talent|organisat|organizat|culture|change.?management|facilitat|corporate|leadership.?develop|workforce)/,
      a:"Our <strong>Organisation Development</strong> practice covers HR &amp; Talent Management advisory, high-performing team facilitation, culture transformation, leadership development, and change management.",
      btns:[{t:'Org Development',u:'services'},{t:'Talk about your organisation',u:'/#book'}]
    },
    {
      re:/(mediat|conflict|dispute|disagree|difficult.?conversation|resolution|simi)/,
      a:"We facilitate <em>Challenging Conversations &amp; Constructive Conflict</em> workshops and support leaders and teams with professional conflict resolution.",
      btns:[{t:'Our Services',u:'services'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/(about|company|bhd|background|history|who are you|what is bhd|mission|values?|philosophy|approach|methodology|how.*work|how does)/,
      a:"<strong>BHD Asia</strong> is a boutique HR consulting, executive coaching and leadership development firm. Founded in Singapore in 2012, we co-design bespoke solutions for clients across Asia Pacific and globally.",
      btns:[{t:'About Us',u:'about'},{t:'Our Services',u:'services'}]
    },
    {
      re:/(book|booking|appointment|sign.?up|register|enrol|enroll|reserve|1.?on.?1|one.?on.?one|free call|consult|discovery|get started|next step|how do i|how to)/,
      a:"The first step is a <strong>free 30-minute discovery call</strong>. Leave your details in the booking form and we reply within one business day, or pick a time straight away.",
      btns:[{t:'Book a free 1:1',u:'/#book'}]
    },
    {
      re:/(coaching|executive.?coach|leadership.?coach|career.?coach|transition.?coach|performance.?coach|life.?coach|personal.?develop|growth|goal)/,
      a:"Our coaching covers <strong>Executive Coaching</strong>, <strong>Transition Coaching</strong>, <strong>Performance Coaching</strong>, <strong>Career Coaching</strong>, Self-Awareness Development, and 360° Debriefs — all fully co-designed.",
      btns:[{t:'Coaching Services',u:'services'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/(partner|associate|network|client|clients|who.*(work|worked)|companies|testimonial|review|results|forbes|icf|noomii)/,
      a:"We've worked with ByteDance (TikTok), Novartis, Philips, VISA, Mastercard, Heineken APAC, and more. Isabelle is an ICF-certified leadership coach and a Global TRE&trade; Certifying Trainer.",
      btns:[{t:'Partners & affiliations',u:'about#partners'},{t:'Book a discovery call',u:'/#book'}]
    },
    {
      re:/(^(hi|hello|hey|hiya|greetings|yo|howdy|sup)$|^good (morning|afternoon|evening)|how are you)/,
      a:"Hello! I'm the BHD Asia assistant 👋 I can help with services, TRE™ workshops, pricing, events, our team, and how to get in touch. What would you like to know?",
      btns:[]
    },
    {
      re:/(thank|thanks|cheers|appreciate|great|perfect|helpful|awesome|wonderful)/,
      a:"You're very welcome! Feel free to ask anything else, or reach us at <span>bonjour&#64;bhd<span style='display:none'>-no-spam</span>asia&#46;com</span>.",
      btns:[]
    },
    {re:/(bye|goodbye|see you|farewell|that.?s all)/, a:"Thanks for visiting BHD Asia. Have a wonderful day! 😊", btns:[]}
  ];

  var FALLBACK_A = "I can help with our <strong>services</strong>, <strong>TRE™ workshops</strong>, <strong>pricing</strong>, <strong>events</strong>, <strong>location</strong> and <strong>contact</strong>. For anything specific, reach Isabelle at <span>bonjour&#64;bhd<span style='display:none'>-no-spam</span>asia&#46;com</span> or WhatsApp +81 80 6515 1778.";
  var FALLBACK_BTNS = [{t:'Services',u:'services'},{t:'Events',u:'events'},{t:'Book a discovery call',u:'/#book'}];

  function answerFor(raw){
    var t = raw.toLowerCase().replace(/['".,!?;:()–—]/g,' ').replace(/\s+/g,' ').trim();
    if(!t) t = raw.toLowerCase().trim();
    for(var i=0;i<KB.length;i++){
      if(KB[i].re.test(t)) return {a:KB[i].a, btns:KB[i].btns};
    }
    // Short unrecognised input — echo the word and redirect helpfully
    if(t.length <= 25){
      return {
        a:"I'm not sure about <em>\"" + esc(raw.trim().substring(0,40)) + "\"</em> — try asking about <strong>services</strong>, <strong>pricing</strong>, <strong>TRE™ workshops</strong>, <strong>events</strong>, or <strong>contact</strong>.",
        btns:[{t:'Services',u:'services'},{t:'Events',u:'events'},{t:'Book a discovery call',u:'/#book'}]
      };
    }
    return {a:FALLBACK_A, btns:FALLBACK_BTNS};
  }

  // FAB
  var fab = document.createElement('div');
  fab.id = 'bhd-fab';
  fab.innerHTML =
    '<a class="bhd-fab-btn bhd-wa" href="' + WA + '" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.5 2.1 7.9L.3 31.6l8-2.1c2.3 1.3 4.9 1.9 7.7 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4zm0 28.3c-2.5 0-4.9-.7-7-1.9l-.5-.3-4.7 1.2 1.3-4.6-.3-.5c-1.4-2.2-2.1-4.7-2.1-7.2C2.9 8.6 8.8 2.8 16 2.8s13.1 5.8 13.1 13.1S23.2 28.7 16 28.7zm7.2-9.8c-.4-.2-2.3-1.2-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.2-.5.3-.9.1-.4-.2-1.6-.6-3.1-1.9-1.2-1-1.9-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.1-1.2-2.9-.3-.7-.6-.6-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.2s1.4 3.7 1.6 4c.2.3 2.8 4.3 6.8 6 .9.4 1.7.6 2.3.8.9.3 1.8.2 2.5.2.8-.1 2.3-.9 2.6-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.4z"/></svg></a>' +
    '<button class="bhd-fab-btn bhd-chat-toggle" aria-label="Open chat assistant" title="Chat with us"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg></button>';
  document.body.appendChild(fab);

  // Chat panel
  var chat = document.createElement('div');
  chat.id = 'bhd-chat';
  chat.className = 'bhd-chat-closed';
  chat.setAttribute('role','dialog');
  chat.setAttribute('aria-label','BHD Asia assistant');
  chat.innerHTML =
    '<div class="bhd-chat-head"><div class="bhd-chat-head-info"><span class="bhd-chat-title">BHD Asia Assistant</span><span class="bhd-chat-status"><span class="bhd-status-dot"></span>Typically replies instantly</span></div><button class="bhd-chat-close" aria-label="Close chat">×</button></div>' +
    '<div class="bhd-chat-msgs" id="bhd-chat-msgs"></div>' +
    '<div class="bhd-chat-quick" id="bhd-chat-quick"></div>' +
    '<form class="bhd-chat-input" id="bhd-chat-form"><input type="text" id="bhd-chat-text" placeholder="Ask about our services…" autocomplete="off"/><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></button></form>';
  document.body.appendChild(chat);

  var msgs = chat.querySelector('#bhd-chat-msgs');
  var quick = chat.querySelector('#bhd-chat-quick');
  var form = chat.querySelector('#bhd-chat-form');
  var input = chat.querySelector('#bhd-chat-text');
  var toggle = fab.querySelector('.bhd-chat-toggle');
  var closeBtn = chat.querySelector('.bhd-chat-close');
  var greeted = false;

  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function addUserMsg(text){
    var d = document.createElement('div');
    d.className = 'bhd-msg bhd-msg-user';
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addBotMsg(result){
    var d = document.createElement('div');
    d.className = 'bhd-msg bhd-msg-bot';
    var html = '<div class="bhd-msg-label">BHD Asia</div>' + result.a;
    if(result.btns && result.btns.length){
      html += '<div class="bhd-msg-btns">' +
        result.btns.map(function(b){
          return '<a href="' + b.u + '" class="bhd-msg-btn">' + b.t + '</a>';
        }).join('') + '</div>';
    }
    d.innerHTML = html;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function renderSuggestions(){
    quick.innerHTML = '';
    freshSuggestions().forEach(function(q){
      var b = document.createElement('button');
      b.className = 'bhd-quick-btn';
      b.type = 'button';
      b.textContent = q;
      b.addEventListener('click', function(){ send(q); });
      quick.appendChild(b);
    });
  }

  function botReply(text){
    var typing = document.createElement('div');
    typing.className = 'bhd-chat-typing';
    typing.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(typing);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function(){
      if(typing.parentNode) typing.parentNode.removeChild(typing);
      addBotMsg(answerFor(text));
      renderSuggestions();
    }, 600);
  }

  function send(text){
    text = (text || '').trim();
    if(!text) return;
    addUserMsg(text);
    botReply(text);
  }

  renderSuggestions();

  function openChat(){
    chat.classList.remove('bhd-chat-closed');
    if(!greeted){ greeted = true; botReply('hello'); }
    setTimeout(function(){ input.focus(); }, 250);
  }
  function closeChat(){ chat.classList.add('bhd-chat-closed'); }

  toggle.addEventListener('click', function(){
    if(chat.classList.contains('bhd-chat-closed')) openChat(); else closeChat();
  });
  closeBtn.addEventListener('click', closeChat);
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var v = input.value;
    input.value = '';
    send(v);
  });
})();

/* ===== Featured events + countdowns: single source of truth =====
   Every page reads this list. An event whose start time has passed, or with
   soldOut:true, is skipped automatically everywhere: the homepage featured
   cards, the events-page countdown and every event-page countdown roll over
   to the next active event on their own. To close an event set soldOut:true;
   to add one, add an entry (keep the list in date order). */
(function(){
  var EVENTS=[
    {id:'module1-singapore',page:'event-module1-singapore',start:'2026-08-29T10:00:00+08:00',soldOut:true,
     cdTitle:'Nervous System Regulation &amp; Neurogenic Tremoring &middot; Singapore',
     cdMeta:'Saturday &amp; Sunday, 29&ndash;30 August 2026 &middot; In-Person &middot; Singapore',
     link:'event-module1-singapore',linkText:'View Event'},
    {id:'internal-alchemy',page:'event-internal-alchemy',start:'2026-09-01T19:00:00+08:00',soldOut:false,
     cdTitle:'Internal Alchemy &middot; Introductory Workshop &middot; Singapore',
     cdMeta:'Tuesday, 1 September 2026 &middot; 7&ndash;9PM &middot; Nilayam Ashtanga Studio, Singapore',
     link:'event-internal-alchemy',linkText:'View Event',
     card:{img:'card-internal-alchemy.webp?v=1',alt:'Internal Alchemy &mdash; Introductory Workshop with Simba Stenqvist',
       tag:'First Time in Singapore',date:'1 September 2026 &nbsp;&middot;&nbsp; 7&ndash;9PM &middot; In-Person &middot; Singapore',
       title:'Internal Alchemy &mdash; Introductory Workshop',
       desc:'Breathwork, fascial release, grounding and tremor work in one integrated system &mdash; led by Simba Stenqvist, creator of Internal Alchemy and Global TRE&trade; Certifying Trainer. S$79.',
       venue:'Nilayam Ashtanga Studio',url:'event-internal-alchemy#register',cta:'Register'}},
    {id:'shaking-online-sep3',page:'event-shaking-shaping-sep3',start:'2026-09-03T19:00:00+08:00',soldOut:true,
     cdTitle:'From Shaking to Shaping &middot; Live Online Session',
     cdMeta:'Thursday, 3 September 2026 &middot; 7&ndash;9PM &middot; Online',
     link:'event-shaking-shaping-sep3',linkText:'View Event'},
    {id:'cert-module2',page:'event-certification',start:'2026-09-26T10:00:00+08:00',soldOut:true,
     cdTitle:'TRE&trade; Provider Certification &middot; Module 2 &middot; Singapore',
     cdMeta:'Saturday &amp; Sunday, 26&ndash;27 September 2026 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027',linkText:'Register Now',
     card:{img:'event-module2.webp?v=4',alt:'TRE&trade; Provider Certification &mdash; Module 2, 26&ndash;27 September 2026, Singapore',
       tag:'Certification &middot; Singapore',date:'26&ndash;27 September 2026 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'TRE&trade; Provider Certification &mdash; Module 2',
       desc:'The certification journey continues &mdash; Module 2 of the Global TRE&trade; Provider Certification with Isabelle Claus Teixeira, Global TRE&trade; Certifying Trainer. The 2026 intake is now closed — the next cohort runs in 2027.',
       venue:'Singapore',url:'event-certification-2027',cta:'Register'}},
    {id:'body-in-the-room',page:'event-body-in-the-room',start:'2026-11-25T19:00:00+08:00',soldOut:false,
     cdTitle:'The Body in the Room &middot; Aun Ali',
     cdMeta:'Wednesday, 25 November 2026 &middot; 7&ndash;9PM SGT &middot; Live Online &middot; S$88',
     link:'event-body-in-the-room',linkText:'View Event',
     card:{img:'card-body-in-the-room.webp?v=1',alt:'The Body in the Room &mdash; Aun Ali, 25 November 2026',
       tag:'Live Online',date:'25 November 2026 &nbsp;&middot;&nbsp; 7&ndash;9PM SGT &middot; Live Online',
       title:'The Body in the Room',
       desc:'Integrating TRE&trade; and somatic practice into psychotherapy &mdash; a trauma-informed online workshop with Aun Ali for psychologists, counsellors and narrative therapists.',
       venue:'Online',url:'event-body-in-the-room',cta:'Details'}},
    {id:'breath-as-medicine',page:'event-breath-as-medicine',start:'2026-12-15T19:00:00+08:00',soldOut:false,
     cdTitle:'Breath as a medicine &middot; Ania Zieli&#324;ska',
     cdMeta:'Tuesday, 15 December 2026 &middot; 7&ndash;9PM SGT &middot; Live Online &middot; S$88',
     link:'event-breath-as-medicine',linkText:'View Event',
     card:{img:'card-breath-as-medicine.webp?v=1',alt:'Ania Zieli&#324;ska, yoga teacher &mdash; Breath as a medicine, 15 December 2026',
       tag:'Live Online',date:'15 December 2026 &nbsp;&middot;&nbsp; 7&ndash;9PM SGT &middot; Live Online',
       title:'Breath as a medicine',
       desc:'An introduction to pranayama with Ania Zieli&#324;ska &mdash; how conscious breathing can support your physical, mental and emotional wellbeing. Beginners welcome.',
       venue:'Online',url:'event-breath-as-medicine',cta:'Details'}},
    {id:'feminine-masculine',page:'event-feminine-masculine',start:'2026-10-28T19:00:00+08:00',soldOut:false,
     cdTitle:'Navigating Feminine &amp; Masculine Energetics &middot; Sara Marie',
     cdMeta:'Wednesday, 28 October 2026 &middot; 7&ndash;9:30PM SGT &middot; Live Online',
     link:'event-feminine-masculine',linkText:'View Event',
     card:{img:'card-feminine-masculine.webp?v=1',alt:'Navigating Feminine &amp; Masculine Energetics &mdash; Sara Marie, 28 October 2026',
       tag:'Live Online',date:'28 October 2026 &nbsp;&middot;&nbsp; 7&ndash;9:30PM SGT &middot; Live Online',
       title:'Navigating Feminine &amp; Masculine Energetics',
       desc:'A live online workshop with Sara Marie &mdash; The Alchemist. Alchemising the pressure of masculine corporate structures into liberation, ease and personal power.',
       venue:'Online',url:'event-feminine-masculine',cta:'Details'}},
    {id:'shaking-oct8',page:'event-shaking-shaping-oct8',start:'2026-10-08T19:00:00+08:00',soldOut:false,
     cdTitle:'From Shaking to Shaping &middot; Live Online Session',
     cdMeta:'Thursday, 8 October 2026 &middot; 7&ndash;9PM &middot; Live Online',
     link:'event-shaking-shaping-oct8',linkText:'View Event',
     card:{img:'card-shaking-online.webp?v=1',alt:'From Shaking to Shaping &mdash; live online session, 8 October 2026',
       tag:'Live Online',date:'8 October 2026 &nbsp;&middot;&nbsp; 7&ndash;9PM &middot; Live Online',
       title:'From Shaking to Shaping &mdash; Live Online Session',
       desc:'Use of TRE&trade; in a coaching context &mdash; one evening online with Isabelle Claus Teixeira, Global TRE&trade; Certifying Trainer, and Saymara Ryon, President of Asocia&#539;ia TRE&trade; Rom&acirc;nia.',
       venue:'Online',url:'event-shaking-shaping-oct8',cta:'Details'}},
    {id:'module1-bucharest',page:'event-module1-bucharest',start:'2026-10-15T17:00:00+03:00',soldOut:true,
     cdTitle:'TRE&trade; Module 1 Bucharest &middot; 15 October 2026',
     cdMeta:'Thursday, 15 October 2026 &middot; Introductory Evening 17:00&ndash;19:00 EET &middot; Bucharest',
     link:'event-module1-bucharest',linkText:'View Event',
     card:{img:'card-bucharest-module1.webp?v=1',alt:'TRE&trade; Module 1 &mdash; Bucharest, Romania, 15&ndash;17 October 2026',
       tag:'21 ICF CCEUs',date:'15&ndash;17 October 2026 &nbsp;&middot;&nbsp; In-Person &middot; Bucharest',
       title:'TRE&trade; Module 1 &mdash; Bucharest, Romania',
       desc:'An immersive 3-day certification training &mdash; the first in Europe in English. Valid as Module 1 of the Global TRE&trade; Provider Certification Program. 21 ICF CCEUs. From &euro;739.',
       venue:'Bucharest, Rom&acirc;nia',url:'event-module1-bucharest',cta:'Details'}},
    {id:'shaking-bucharest-1',page:'event-shaking-shaping',start:'2026-10-20T10:00:00+03:00',soldOut:true,
     cdTitle:'From Shaking to Shaping &middot; Bucharest &middot; 20 October 2026',
     cdMeta:'Tuesday, 20 October 2026 &middot; In-Person &middot; Bucharest, Rom&acirc;nia',
     link:'event-shaking-shaping',linkText:'View Event',
     card:{img:'card-shaking-to-shaping.webp?v=1',alt:'From Shaking to Shaping &mdash; Isabelle Claus Teixeira and Saymara Ryon, Bucharest',
       tag:'Isabelle &amp; Saymara',date:'20 &amp; 24 October 2026 &nbsp;&middot;&nbsp; In-Person &middot; Bucharest',
       title:'From Shaking to Shaping &mdash; Bucharest',
       desc:'Use of TRE&trade; in a coaching context &mdash; half-day in-person intensives in Bucharest, co-led by Isabelle Claus Teixeira and Saymara Ryon, President of Asocia&#539;ia TRE&trade; Rom&acirc;nia. From &euro;97.',
       venue:'Bucharest',url:'event-shaking-shaping',cta:'Details'}},
    {id:'shaking-bucharest-2',page:'event-shaking-shaping',start:'2026-10-24T10:00:00+03:00',soldOut:true,
     cdTitle:'From Shaking to Shaping &middot; Bucharest &middot; 24 October 2026',
     cdMeta:'Saturday, 24 October 2026 &middot; In-Person &middot; Bucharest, Rom&acirc;nia',
     link:'event-shaking-shaping',linkText:'View Event'},
    {id:'art-of-conscious-rest',page:'event-art-of-conscious-rest',start:'2027-01-24T20:00:00+08:00',soldOut:false,
     cdTitle:'The Art of Conscious Rest &middot; Olga Titkova',
     cdMeta:'Sunday, 24 January 2027 &middot; 8&ndash;10PM SGT &middot; Live Online &middot; S$88',
     link:'event-art-of-conscious-rest',linkText:'View Event',
     card:{img:'card-art-of-conscious-rest.webp?v=1',alt:'Olga Titkova, yoga and mindfulness teacher &mdash; The Art of Conscious Rest, 24 January 2027',
       tag:'Live Online',date:'24 January 2027 &nbsp;&middot;&nbsp; 8&ndash;10PM SGT &middot; Live Online',
       title:'The Art of Conscious Rest',
       desc:'Experiencing deep relaxation through Yoga Nidra with Olga Titkova, yoga and mindfulness teacher. No previous Yoga Nidra experience is required.',
       venue:'Online',url:'event-art-of-conscious-rest',cta:'Details'}},
    {id:'cert-module3',page:'event-certification',start:'2027-02-20T10:00:00+08:00',soldOut:true,
     cdTitle:'TRE&trade; Provider Certification &middot; Module 3 &middot; Singapore',
     cdMeta:'Saturday &amp; Sunday, 20&ndash;21 February 2027 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027',linkText:'Register Now',
     card:{img:'event-module2.webp?v=4',alt:'TRE&trade; Provider Certification &mdash; Module 3, 20&ndash;21 February 2027, Singapore',
       tag:'Certification &middot; Singapore',date:'20&ndash;21 February 2027 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'TRE&trade; Provider Certification &mdash; Module 3',
       desc:'The final module of the Global TRE&trade; Provider Certification &mdash; certification weekend with Isabelle Claus Teixeira, Global TRE&trade; Certifying Trainer. The 2026 intake is now closed.',
       venue:'Singapore',url:'event-certification-2027',cta:'Register'}},
    {id:'intro-tre-singapore-2027-feb',page:'event-intro-tre-singapore-2027',start:'2027-02-23T19:00:00+08:00',end:'2027-02-23T21:00:00+08:00',soldOut:false,
     cdTitle:'Introduction to TRE&trade; &middot; In Person &middot; Singapore',
     cdMeta:'Tuesday, 23 February 2027 &middot; 7&ndash;9PM SGT &middot; In Person &middot; S$88',
     link:'https://calendly.com/bhdasia/registration-intro-to-tre-sg',linkText:'Register Now',
     card:{img:'event-intro-tre-singapore-2027.webp?v=20261204i',alt:'Introduction to TRE&trade; &mdash; in person in Singapore, 2027, with Isabelle Claus Teixeira and Simba Stenqvist',
       tag:'In Person &middot; Singapore',date:'Tue 23 Feb 2027 &nbsp;&middot;&nbsp; 7&ndash;9PM &middot; In Person',
       title:'Introduction to TRE&trade;',
       desc:'A 2-hour in-person workshop for the general public in Singapore, with Isabelle Claus Teixeira and Simba Stenqvist. At Untangled Minds, Geylang. S$88 (S$66 with a discount code).',
       venue:'Untangled Minds, Singapore',url:'https://calendly.com/bhdasia/registration-intro-to-tre-sg',cta:'Register'}},
    {id:'intro-internal-alchemy-singapore-2027-feb',page:'event-intro-internal-alchemy-singapore-2027',start:'2027-02-25T19:00:00+08:00',end:'2027-02-25T21:00:00+08:00',soldOut:false,
     cdTitle:'Introduction to Internal Alchemy &middot; In Person &middot; Singapore',
     cdMeta:'Thursday, 25 February 2027 &middot; 7&ndash;9PM SGT &middot; In Person &middot; S$88',
     link:'https://calendly.com/bhdasia/registration-intro-to-tre-sg',linkText:'Register Now',
     card:{img:'event-intro-internal-alchemy-singapore-2027.webp?v=20261205a',alt:'Introduction to Internal Alchemy — in person in Singapore, 2027, with Simba Stenqvist and Isabelle Claus Teixeira',
       tag:'In Person &middot; Singapore',date:'Thu 25 Feb 2027 &nbsp;&middot;&nbsp; 7&ndash;9PM &middot; In Person',
       title:'Introduction to Internal Alchemy',
       desc:'An evening introduction to Internal Alchemy in Singapore, led by its creator Simba Stenqvist with Isabelle Claus Teixeira. At Untangled Minds, Geylang. S$88 (S$66 with a discount code).',
       venue:'Untangled Minds, Singapore',url:'https://calendly.com/bhdasia/registration-intro-to-tre-sg',cta:'Register'}},
    {id:'shaking-to-shaping-singapore-2027-feb',page:'event-shaking-to-shaping-singapore',start:'2027-02-24T19:00:00+08:00',end:'2027-02-24T22:00:00+08:00',soldOut:false,
     cdTitle:'Shaking to Shaping &middot; TRE&trade; for Coaches &middot; Singapore',
     cdMeta:'Wednesday, 24 February 2027 &middot; 7&ndash;10PM SGT &middot; In Person &middot; S$149 (S$99 with a discount code)',
     link:'event-shaking-to-shaping-singapore#register',linkText:'Register Now',
     card:{img:'event-shaking-to-shaping-singapore.webp?v=20261205s',alt:'Shaking to Shaping &mdash; TRE&trade; for Coaches, in person in Singapore, 2027, with Isabelle Claus Teixeira and Simba Stenqvist',
       tag:'In Person &middot; 3 ICF CCEs',date:'24 Feb, 30 Jun &amp; 2 Nov 2027 &nbsp;&middot;&nbsp; 7&ndash;10PM &middot; In Person',
       title:'Shaking to Shaping &mdash; TRE&trade; for Coaches',
       desc:'An ICF-accredited 3-hour TRE&trade; workshop for coaches in Singapore, with Isabelle Claus Teixeira and Simba Stenqvist. 3 ICF CCEs. Choose one of three dates. S$149 (S$99 with a discount code).',
       venue:'Singapore',url:'event-shaking-to-shaping-singapore#register',cta:'Register'}},
    {id:'cert-2027',page:'event-certification-2027',start:'2027-04-24T09:00:00+08:00',soldOut:false,
     cdTitle:'Become a Certified TRE&trade; Provider &middot; 2027 Cohort &middot; Singapore',
     cdMeta:'Module 1: 24&ndash;25 April 2027 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027#register',linkText:'Register Now',
     card:{img:'card-certification-2027.webp?v=20261107b',alt:'Become a Certified TRE&trade; Provider &mdash; 2027 Cohort, Singapore',
       tag:'Certification &middot; 2027',date:'Apr&ndash;Oct 2027 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'Become a Certified TRE&trade; Provider &mdash; 2027 Cohort',
       desc:'The 2027 Singapore cohort of the Global TRE&trade; Provider Certification &mdash; co-taught by Isabelle Claus Teixeira &amp; Simba Stenqvist. Module 1: 24&ndash;25 Apr, Module 2: 3&ndash;4 Jul, Module 3: 30&ndash;31 Oct 2027, with Growth, Foundational and Refresher packages. From S$2,200 early bird until 31 Mar 2027.',
       venue:'Singapore',url:'event-certification-2027',cta:'Details'}},
    {id:'cert-2027-growth',page:'event-certification-2027-growth',start:'2027-04-24T09:00:00+08:00',soldOut:false,
     cdTitle:'Growth Package &middot; Singapore',
     cdMeta:'Module 1: 24&ndash;25 April 2027 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027-growth#register',linkText:'Register Now',
     card:{img:'event-cert-2027-growth.webp?v=20261107b',alt:'TRE&trade; Provider Certification 2027 &mdash; Growth Package, Singapore',
       tag:'Certification &middot; 2027',date:'Apr&ndash;Oct 2027 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'Growth Package &mdash; TRE&trade; Provider Certification 2027',
       desc:'For new students: the full certification with ICF credits and three bonus programmes. Early bird S$5,888 until 31 Mar 2027; regular S$6,888.',
       venue:'Singapore',url:'event-certification-2027-growth',cta:'Details'}},
    {id:'cert-2027-foundational',page:'event-certification-2027-foundational',start:'2027-04-24T09:00:00+08:00',soldOut:false,
     cdTitle:'Foundational Package &middot; Singapore',
     cdMeta:'Module 1: 24&ndash;25 April 2027 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027-foundational#register',linkText:'Register Now',
     card:{img:'event-cert-2027-foundational.webp?v=20261107b',alt:'TRE&trade; Provider Certification 2027 &mdash; Foundational Package, Singapore',
       tag:'Certification &middot; 2027',date:'Apr&ndash;Oct 2027 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'Foundational Package &mdash; TRE&trade; Provider Certification 2027',
       desc:'For new students: the complete certification pathway, without ICF credits and bonus programmes. Early bird S$4,888 until 31 Mar 2027; regular S$5,888.',
       venue:'Singapore',url:'event-certification-2027-foundational',cta:'Details'}},
    {id:'cert-2027-refresher',page:'event-certification-2027-refresher',start:'2027-04-24T09:00:00+08:00',soldOut:false,
     cdTitle:'Refresher Packages &middot; Singapore',
     cdMeta:'Module 1: 24&ndash;25 April 2027 &middot; In-Person &middot; Singapore',
     link:'event-certification-2027-refresher#register',linkText:'Register Now',
     card:{img:'event-cert-2027-refresher.webp?v=20261107b',alt:'TRE&trade; Provider Certification 2027 &mdash; Refresher Packages, Singapore',
       tag:'Certification &middot; 2027',date:'Apr&ndash;Oct 2027 &nbsp;&middot;&nbsp; In-Person &middot; Singapore',
       title:'Refresher Packages &mdash; TRE&trade; Provider Certification 2027',
       desc:'For accredited TRE&trade; Providers and trainees: 4 options from S$2,200 early bird until 31 Mar 2027 (regular from S$2,900).',
       venue:'Singapore',url:'event-certification-2027-refresher',cta:'Details'}},
    {id:'tre-module1-lisbon',page:'event-tre-module1-lisbon',start:'2027-05-28T10:00:00+01:00',end:'2027-05-30T18:00:00+01:00',soldOut:false,
     cdTitle:'TRE&trade; Module 1 &middot; Lisbon, Portugal',
     cdMeta:'28&ndash;30 May 2027 &middot; In Person &middot; Lisboa &middot; from &euro;739',
     link:'event-tre-module1-lisbon#register',linkText:'Register Now',
     card:{img:'card-event-lisbon-module1.webp?v=2',alt:'TRE&trade; Module 1 Lisboa, Portugal, 28&ndash;30 May 2027',
       tag:'Lisboa &middot; 21 ICF CCEUs',date:'28&ndash;30 May 2027 &nbsp;&middot;&nbsp; In Person &middot; Lisboa',
       title:'TRE&trade; Module 1 &mdash; Lisbon',
       desc:'ICF-accredited TRE&trade; Module 1 in Lisboa with Isabelle Claus Teixeira, assisted by Saymara Ryon. The 21 ICF CCEUs require the additional 4-hour Self-Care &amp; Presence for Coaches session (30 May, 14:00&ndash;18:00). From &euro;739 early bird until 31 March 2027.',
       venue:'Lisboa, Portugal',url:'event-tre-module1-lisbon',cta:'Details'}},
    {id:'tre-certification-lisbon',page:'event-tre-certification-lisbon',start:'2027-05-28T10:00:00+01:00',end:'2027-10-24T18:00:00+01:00',soldOut:false,
     cdTitle:'TRE&trade; Certification &middot; Lisboa 2027',
     cdMeta:'Module 1: 28&ndash;30 May 2027 &middot; In Person &middot; Lisboa',
     link:'event-tre-certification-lisbon#register',linkText:'Register Now',
     card:{img:'event-lisbon-certification.webp?v=2',alt:'TRE&trade; Certification, Portugal 2027 cohort in Lisboa',
       tag:'Certification &middot; Lisboa',date:'May&ndash;Oct 2027 &nbsp;&middot;&nbsp; In Person &middot; Lisboa',
       title:'TRE&trade; Certification &mdash; Lisboa 2027',
       desc:'The complete Global TRE&trade; Provider Certification in Lisboa: Module 1 28&ndash;30 May, Module 2 1&ndash;4 June, Module 3 22&ndash;24 October 2027, with Isabelle Claus Teixeira. 21 ICF CCEs for Module 1. Early bird &euro;2,949 paid in full until 31 March 2027.',
       venue:'Lisboa, Portugal',url:'event-tre-certification-lisbon',cta:'Details'}},
    {id:'tre-scotland-online',page:'event-tre-module1-online-scotland',start:'2027-06-18T14:00:00+01:00',end:'2027-06-20T18:00:00+01:00',soldOut:false,
     cdTitle:'TRE&trade; Module 1 ONLINE with TRE Scotland',
     cdMeta:'18&ndash;20 June 2027 &middot; Live Online &middot; UK time',
     link:'event-tre-module1-online-scotland#register',linkText:'Register Now',
     card:{img:'event-tre-scotland-online.webp?v=1',alt:'TRE&trade; Module 1 ONLINE with TRE Scotland, 18&ndash;20 June 2027',
       tag:'Live Online &middot; 21 ICF CCEUs',date:'18&ndash;20 June 2027 &nbsp;&middot;&nbsp; Live Online &middot; UK time',
       title:'TRE&trade; Module 1 ONLINE with TRE Scotland',
       desc:'ICF-accredited TRE&trade; Module 1 taught online by Isabelle Claus Teixeira with TRE Scotland. Limited to 15 participants. Early bird &pound;488 until 31 May 2027, then &pound;589.',
       venue:'Online',url:'event-tre-module1-online-scotland',cta:'Details'}},
    {id:'shaking-to-shaping-singapore-2027-jun',page:'event-shaking-to-shaping-singapore',start:'2027-06-30T19:00:00+08:00',end:'2027-06-30T22:00:00+08:00',soldOut:false,
     cdTitle:'Shaking to Shaping &middot; TRE&trade; for Coaches &middot; Singapore',
     cdMeta:'Wednesday, 30 June 2027 &middot; 7&ndash;10PM SGT &middot; In Person &middot; S$149 (S$99 with a discount code)',
     link:'event-shaking-to-shaping-singapore#register',linkText:'Register Now',
     card:{img:'event-shaking-to-shaping-singapore.webp?v=20261205s',alt:'Shaking to Shaping &mdash; TRE&trade; for Coaches, in person in Singapore, 2027, with Isabelle Claus Teixeira and Simba Stenqvist',
       tag:'In Person &middot; 3 ICF CCEs',date:'30 Jun &amp; 2 Nov 2027 &nbsp;&middot;&nbsp; 7&ndash;10PM &middot; In Person',
       title:'Shaking to Shaping &mdash; TRE&trade; for Coaches',
       desc:'An ICF-accredited 3-hour TRE&trade; workshop for coaches in Singapore, with Isabelle Claus Teixeira and Simba Stenqvist. 3 ICF CCEs. Choose 30 June or 2 November 2027. S$149 (S$99 with a discount code).',
       venue:'Singapore',url:'event-shaking-to-shaping-singapore#register',cta:'Register'}},
    {id:'shaking-to-shaping-singapore-2027-nov',page:'event-shaking-to-shaping-singapore',start:'2027-11-02T19:00:00+08:00',end:'2027-11-02T22:00:00+08:00',soldOut:false,
     cdTitle:'Shaking to Shaping &middot; TRE&trade; for Coaches &middot; Singapore',
     cdMeta:'Tuesday, 2 November 2027 &middot; 7&ndash;10PM SGT &middot; In Person &middot; S$149 (S$99 with a discount code)',
     link:'event-shaking-to-shaping-singapore#register',linkText:'Register Now',
     card:{img:'event-shaking-to-shaping-singapore.webp?v=20261205s',alt:'Shaking to Shaping &mdash; TRE&trade; for Coaches, in person in Singapore, 2027, with Isabelle Claus Teixeira and Simba Stenqvist',
       tag:'In Person &middot; 3 ICF CCEs',date:'2 November 2027 &nbsp;&middot;&nbsp; 7&ndash;10PM &middot; In Person',
       title:'Shaking to Shaping &mdash; TRE&trade; for Coaches',
       desc:'An ICF-accredited 3-hour TRE&trade; workshop for coaches in Singapore, with Isabelle Claus Teixeira and Simba Stenqvist. 3 ICF CCEs. S$149 (S$99 with a discount code).',
       venue:'Singapore',url:'event-shaking-to-shaping-singapore#register',cta:'Register'}}
  ];
  window.BHD_EVENTS=EVENTS;

  var CAL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
  var PIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

  function activeEvents(){
    var now=new Date(),out=[],i;
    for(i=0;i<EVENTS.length;i++){
      if(!EVENTS[i].soldOut&&new Date(EVENTS[i].start)>now)out.push(EVENTS[i]);
    }
    out.sort(function(a,b){return new Date(a.start)-new Date(b.start)});
    return out;
  }
  var pageFile=((location.pathname.split('/').pop()||'index').replace(/\.html$/i,'')||'index').toLowerCase();

  /* --- Homepage featured cards: always the next two active events --- */
  var homeGrid=document.querySelector('.home-events-grid');
  if(homeGrid){
    var hl=activeEvents(),seen={},feat=[],h;
    for(h=0;h<hl.length&&feat.length<3;h++){
      if(hl[h].card&&!seen[hl[h].page]){seen[hl[h].page]=1;feat.push(hl[h]);}
    }
    if(feat.length){
      homeGrid.innerHTML=feat.map(function(e){
        var c=e.card,ext=/^https?:/i.test(c.url)?' target="_blank" rel="noopener"':'';
        return '<div class="home-evt-card">'
          +'<div class="hec-img"><img src="'+c.img+'"'+(function(u){var b=u.split('?'),m=b[0].match(/^(.*)\.webp$/);return m&&window.__bhd960&&window.__bhd960.indexOf(b[0])>-1?' srcset="'+m[1]+'-960.webp'+(b[1]?'?'+b[1]:'')+' 960w, '+u+' 1920w" sizes="(max-width:700px) 100vw, (max-width:1100px) 50vw, 33vw"':''})(c.img)+' alt="'+c.alt+'" width="1920" height="1080" loading="lazy"/></div>'
          +'<div class="hec-body">'
          +'<span class="hec-tag">'+c.tag+'</span>'
          +'<div class="hec-date">'+CAL+c.date+'</div>'
          +'<h3>'+c.title+'</h3>'
          +'<p>'+c.desc+'</p>'
          +'<div class="hec-footer">'
          +'<span class="hec-meta">'+PIN+c.venue+'</span>'
          +'<a class="et_pb_button" href="'+c.url+'"'+ext+'>'+c.cta+' &rarr;</a>'
          +'</div></div></div>';
      }).join('');
    }else{
      homeGrid.innerHTML='<div class="home-evt-card"><div class="hec-body"><span class="hec-tag">Upcoming Events</span><h3>New dates coming soon</h3><p>New workshops and certification dates are announced here first &mdash; check back soon.</p><div class="hec-footer"><span class="hec-meta"></span><a class="et_pb_button" href="events">View All Events &rarr;</a></div></div></div>';
    }
  }

  /* --- Countdown: any page with an #event-countdown block --- */
  var timerEl=document.getElementById('event-countdown');
  if(timerEl&&timerEl.closest){
    var section=timerEl.closest('.countdown-section,.home-countdown');
    var scope=section||document,timerId=null,hadTarget=false;
    var pad=function(n){return String(n).padStart(2,'0')};
    var setNum=function(id,val){
      var el=document.getElementById(id);
      if(!el||el.textContent===val)return;
      el.textContent=val;
      el.classList.remove('c-flip');void el.offsetWidth;el.classList.add('c-flip');
    };
    var render=function(){
      var list=activeEvents(),own=null,i;
      for(i=0;i<list.length;i++){if(list[i].page===pageFile){own=list[i];break}}
      var target=own||list[0];
      if(!target){
        if(hadTarget){timerEl.innerHTML='<p style="color:var(--blue);font-weight:700;font-size:16px;margin:0">This event has started!</p>';}
        else if(section){section.style.display='none';}
        return;
      }
      hadTarget=true;
      var tEl=scope.querySelector('.countdown-title');if(tEl)tEl.innerHTML=target.cdTitle;
      var mEl=scope.querySelector('.cd-meta-text');if(mEl)mEl.innerHTML=target.cdMeta;
      if(!own){
        var lEl=scope.querySelector('.countdown-text .section-label');if(lEl)lEl.textContent='Next Upcoming Event';
        var aEl=scope.querySelector('.countdown-text a.et_pb_button');
        if(aEl){
          aEl.innerHTML=target.linkText+' &rarr;';
          aEl.setAttribute('href',target.link);
          if(/^https?:/i.test(target.link)){aEl.setAttribute('target','_blank');aEl.setAttribute('rel','noopener');}
          else{aEl.removeAttribute('target');aEl.removeAttribute('rel');}
        }
      }
      var goal=new Date(target.start);
      var tick=function(){
        var diff=goal-new Date();
        if(diff<=0){render();return;}
        setNum('c-days',pad(Math.floor(diff/86400000)));
        setNum('c-hours',pad(Math.floor(diff%86400000/3600000)));
        setNum('c-mins',pad(Math.floor(diff%3600000/60000)));
        setNum('c-secs',pad(Math.floor(diff%60000/1000)));
        timerId=setTimeout(tick,1000);
      };
      if(timerId)clearTimeout(timerId);
      tick();
    };
    render();
  }

  /* --- Events page grid: retire cards whose event has fully passed --- */
  var eventsGrid=document.querySelector('.events-grid');
  if(eventsGrid){
    var hasFuture={},now=new Date(),g;
    for(g=0;g<EVENTS.length;g++){
      if(!EVENTS[g].soldOut&&new Date(EVENTS[g].start)>now)hasFuture[EVENTS[g].page]=true;
    }
    var pastCards=[];
    eventsGrid.querySelectorAll('.evt-card[data-evt-page]').forEach(function(cardEl){
      var p=cardEl.getAttribute('data-evt-page');
      if(hasFuture[p]||cardEl.classList.contains('is-sold')||cardEl.classList.contains('is-past'))return;
      cardEl.classList.add('is-past');
      var img=cardEl.querySelector('.ec-img');
      if(img&&!img.querySelector('.ec-soldout')){
        var b=document.createElement('span');b.className='ec-soldout';b.textContent='Event Ended';img.insertBefore(b,img.firstChild);
      }
      var fill=cardEl.querySelector('.ec-btn-fill');
      if(fill){fill.textContent='View Event';fill.setAttribute('href',p);fill.removeAttribute('target');fill.removeAttribute('rel');}
      pastCards.push(cardEl);
    });
    /* Order: available upcoming first (priority), then sold-out, then past at the very back */
    eventsGrid.querySelectorAll('.evt-card.is-sold').forEach(function(c){eventsGrid.appendChild(c);});
    pastCards.forEach(function(c){eventsGrid.appendChild(c);});
  }
})();

// ── Email a form submission straight to Isabelle (FormSubmit) ────────────────
// Called alongside the existing Google Sheet POST so every enquiry both logs
// to the sheet AND lands in Isabelle's inbox.
// 4 Nov 2026: the emails to Isabelle's inbox now come from the Lead Capture Apps Script itself (one email per real lead, rows marked "Possible spam" are not emailed), not FormSubmit (it was down). So this stays false: the sheet send IS the email. true would ALSO email through FormSubmit = duplicates.
var BHD_LEAD_EMAIL_ON = false;
var BHD_LEAD_SHEET = 'https://script.google.com/macros/s/AKfycbxkv934L8ffTxU1TPUiw3jn9Hu6KmdE0Ol1CcJRB_vWstls2xiZHHb-LErG5qHXdTuX/exec';
/* Lead spam filter, 2026-11-04. Master copy for hummingbeing.com (scripts.js), bhdasia.com (shared.js)
   and tre-in-singapore.com (assets/js/main.js): keep the three copies identical to this body.
   The bots that hit these forms Aug-Nov 2026 fill every field with random letters (name "Tzmkk Vcmapym",
   message "AMvGAATvnQOehLrFlht") and use dotted Gmail addresses (o.ko.z.a.ta.l.u.9.3@gmail.com).
   Score: a random mixed-case word in any field = 2, a dotted Gmail address = 1, an unpronounceable
   name word = 1. 2 or more = bot: the lead still goes to the Lead Capture sheet, marked "Possible spam",
   but no email is sent. Tested on all 46 sheet rows to 4 Nov 2026: 35/35 bots caught, 0 real people flagged. */
function leadLooksLikeBot(d) {
  d = d || {};
  var vals = [], k, i, score = 0;
  for (k in d) {
    if (Object.prototype.hasOwnProperty.call(d, k) && k.charAt(0) !== '_' && typeof d[k] === 'string') vals.push(d[k]);
  }
  /* 1) a random mixed-case word: 10+ letters with 3+ capitals after the first letter and 3+ lower-case letters */
  var words = vals.join(' ').match(/[A-Za-z]{10,}/g) || [];
  for (i = 0; i < words.length; i++) {
    var up = (words[i].slice(1).match(/[A-Z]/g) || []).length, lo = (words[i].match(/[a-z]/g) || []).length;
    if (up >= 3 && lo >= 3) { score += 2; break; }
  }
  /* 2) a dotted Gmail address: 4+ dot-separated parts, or 3+ parts of one or two characters (j.p.smith@ passes) */
  var em = String(d.email || d.Email || '').trim().toLowerCase().match(/^([^@\s]+)@(gmail|googlemail)\.com$/);
  if (em) {
    var parts = em[1].split('.'), short = 0;
    for (i = 0; i < parts.length; i++) if (parts[i].length <= 2) short++;
    if (parts.length >= 4 || short >= 3) score += 1;
  }
  /* 3) an unpronounceable name word (plain a-z only): 4+ letters with no vowel, or 5+ consonants in a row */
  var nm = String(d.name || d.fullname || d.Name || '').toLowerCase().split(/\s+/);
  for (i = 0; i < nm.length; i++) {
    if (/^[a-z]{4,}$/.test(nm[i]) && (!/[aeiouy]/.test(nm[i]) || /[bcdfghjklmnpqrstvwxz]{5,}/.test(nm[i]))) { score += 1; break; }
  }
  return score >= 2;
}
// Every caller runs bhdEmailLead(data) BEFORE posting the same data object to the sheet, so a bot's
// row is marked "Possible spam" here and logged; only real people are emailed.
function bhdEmailLead(data){
  var bot = false;
  try{
    bot = leadLooksLikeBot(data);
    if(bot && data && !/^Possible spam/.test(data.inquiry || '')){ data.inquiry = 'Possible spam — ' + (data.inquiry || ''); }
  }catch(e){}
  if(!BHD_LEAD_EMAIL_ON || bot){ return Promise.resolve(); }
  try{
    data = data || {};
    var payload = {
      _subject: 'New enquiry from bhdasia.com' + (data.source ? ' — ' + data.source : ''),
      _template: 'table',
      _replyto: data.email || '',
      Name: data.name || data.fullname || '',
      Email: data.email || '',
      Phone: data.phone || '',
      Event: data.event || '',
      Enquiry: data.inquiry || '',
      Source: data.source || '',
      Message: data.message || '',
      Consent: data.gdpr_consent || (window.gdprConsentSummary ? window.gdprConsentSummary() : '')
    };
    // keepalive: the send survives a navigation (register gate redirects to the payment page)
    return fetch('https://formsubmit.co/ajax/' + 'bonjour' + '@' + 'bhdasia.com', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(function(){});
  }catch(e){}
}

// ── Register-first gate for guest-facilitator events (2026-10-12, extended 2026-10-19) ──
// Each event page has #reg-step1 (form #evt-reg-form, with the required consent box) and
// #reg-step2, then calls bhdRegGate(REG) with its config:
//   slug, title, sheet, event, source, price, note, codeNote?,
//   pay:[{label,url}|{label,value}],
//   discount?:{hash:<sha256 hex of the UPPERCASE code, or a list of them>, price, pay:[{label,url}]}
// The lead goes out via bhdEmailLead + the Apps Script sheet (keepalive). Then step 2 shows;
// when the event has exactly ONE payment link, the visitor is taken there in the same tab after
// ~1.5 s (a valid discount code picks the discounted link). Several payment options (Wise +
// PayPal) or a code without a discounted link: step 2 only, no auto redirect. A returning visitor
// (localStorage reg-<slug>) sees step 2 with the button, never an auto redirect.
function bhdRegGate(REG){
  var s1=document.getElementById('reg-step1'),s2=document.getElementById('reg-step2'),KEY='reg-'+REG.slug;
  if(!s1||!s2)return;
  function store(op,v){try{if(op==='get')return localStorage.getItem(KEY);if(op==='set')localStorage.setItem(KEY,v);if(op==='del')localStorage.removeItem(KEY)}catch(e){}return null}
  function el(t,c,x){var n=document.createElement(t);if(c)n.className=c;if(x!=null)n.textContent=x;return n}
  function payFor(disc){return disc&&REG.discount?REG.discount.pay:REG.pay}
  function autoUrl(hasCode,disc){
    var p=payFor(disc);
    if(!p||p.length!==1||!p[0].url)return null;
    if(hasCode&&!disc&&REG.codeNote)return null; // code given, discounted link unknown: Isabelle follows up
    return p[0].url;
  }
  function show2(first,hasCode,disc,auto){
    s2.textContent='';
    var h=el('h4',null,'Complete your registration');h.tabIndex=-1;h.id='reg-step2-title';s2.appendChild(h);
    var price=disc&&REG.discount&&REG.discount.price?REG.discount.price:REG.price;
    if(auto)s2.appendChild(el('p','reg-going','Thank you'+(first?', '+first:'')+' — taking you to the secure payment page…'));
    else s2.appendChild(el('p',null,'Thank you'+(first?', '+first:'')+'. '+price));
    var pay=el('div','reg-pay');
    payFor(disc).forEach(function(p){
      if(p.url){var a=el('a','et_pb_button',p.label);a.href=p.url;a.target='_blank';a.rel='noopener';pay.appendChild(a)}
      else{var b=el('div','reg-paypal'),sp=el('span');var lab=el('b',null,p.label);sp.appendChild(lab);sp.appendChild(document.createTextNode(p.value));b.appendChild(sp);
        var cb=el('button','reg-copy','Copy');cb.type='button';cb.setAttribute('aria-label','Copy '+p.label+' address');
        cb.onclick=function(){var done=function(){cb.textContent='Copied'};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(p.value).then(done,function(){})}else{var t=el('textarea');t.value=p.value;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(t)}};
        b.appendChild(cb);pay.appendChild(b)}
    });
    s2.appendChild(pay);
    if(hasCode&&!disc&&REG.codeNote)s2.appendChild(el('p',null,REG.codeNote));
    s2.appendChild(el('p',null,REG.note));
    var again=el('button','reg-again','Not you? Register someone else');again.type='button';
    again.onclick=function(){store('del');s2.hidden=true;s1.hidden=false;var f=document.getElementById('evt-reg-form');if(f){f.reset();f.querySelector('input:not([type=hidden])').focus()}};
    s2.appendChild(again);
    s1.hidden=true;s2.hidden=false;
  }
  function focusBox(){if(!s2.hidden){var t=document.getElementById('reg-step2-title');if(t)t.focus({preventScroll:true})}else{var i=s1.querySelector('input[name=name]');if(i)i.focus({preventScroll:true})}}
  function sha256hex(s){
    try{if(!(window.crypto&&crypto.subtle&&window.TextEncoder))return Promise.resolve('');
      return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2)}).join('')},function(){return''})}
    catch(e){return Promise.resolve('')}
  }
  window.submitReg=function(e){
    e.preventDefault();var f=document.getElementById('evt-reg-form'),btn=f.querySelector('button[type=submit]');
    if(f.consent&&!f.consent.checked){f.consent.focus();return}
    btn.disabled=true;btn.textContent='Sending…';
    var code=(f.code?f.code.value:'').trim(),msg=[],ts=new Date().toISOString(),upd=(window.gdprConsentSummary&&gdprConsentSummary(f))||'not recorded';
    if(f.country&&f.country.value.trim())msg.push('Country: '+f.country.value.trim());
    if(code)msg.push('Discount code: '+code);
    if(f.message&&f.message.value.trim())msg.push('Message: '+f.message.value.trim());
    msg.push('Registration consent: yes ('+ts+') | GDPR: '+upd);
    var data={source:REG.source,event:REG.event,inquiry:'Event registration — '+REG.title,name:f.name.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),country:f.country?f.country.value.trim():'',discount_code:code,consent:'yes ('+ts+')',gdpr_consent:upd,message:msg.join('\n')};
    var sends=[];
    try{sends.push(bhdEmailLead(data))}catch(x){}
    try{sends.push(fetch(REG.sheet,{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams(data)}).catch(function(){}))}catch(x){}
    var hashP=(code&&REG.discount&&REG.discount.hash)?sha256hex(code.toUpperCase()):Promise.resolve('');
    var waitSends=new Promise(function(res){Promise.all(sends).then(res,res);setTimeout(res,1500)});
    var first=data.name.split(/\s+/)[0];
    Promise.all([hashP,waitSends]).then(function(r){
      var disc=!!(REG.discount&&r[0]&&[].concat(REG.discount.hash).indexOf(r[0])>-1),url=autoUrl(!!code,disc);
      store('set',JSON.stringify({first:first,code:!!code,disc:disc}));
      show2(first,!!code,disc,!!url);btn.disabled=false;btn.textContent='Continue to registration →';focusBox();
      if(url)setTimeout(function(){window.location.href=url},1500);
    });
  };
  var saved=store('get');
  if(saved){try{var o=JSON.parse(saved);show2(o.first||'',!!o.code,!!o.disc,false)}catch(e){store('del')}}
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href="#register"]');if(a)setTimeout(focusBox,450)});
  if(location.hash==='#register')setTimeout(focusBox,600);
}

/* ════════════════════════════════════════════════════════════════════════
   INTERACTIVE LAYER — 2026-09-30 (ported from hummingbeing.com)
   buttons · mobile menu sheet. Styles in style.css, same heading.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function lum(rgb) {
    var m = (rgb || '').match(/[\d.]+/g); if (!m) return 1;
    var c = m.slice(0, 3).map(function (v) { v = v / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
  }
  function alpha(rgb) { var m = (rgb || '').match(/[\d.]+/g); return m && m.length > 3 ? +m[3] : 1; }
  // Dark or light surface behind an element: nearest opaque background colour, else anything
  // painting an image/video (hero photos and videos count as dark).
  function onDark(el) {
    for (var e = el.parentElement; e && e !== document.documentElement; e = e.parentElement) {
      var cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return true;
      if (e.querySelector(':scope > video, :scope > .evt-hero-img, :scope > img.hero-bg, :scope > canvas')) return true;
      if (alpha(cs.backgroundColor) > .5) return lum(cs.backgroundColor) < .35;
      if (/gradient/.test(cs.backgroundImage)) {
        var cols = (cs.backgroundImage.match(/rgba?\([^)]+\)/g) || []).filter(function (c) { return alpha(c) >= .5; });
        if (cols.length) { var avg = cols.reduce(function (t, c) { return t + lum(c); }, 0) / cols.length; return avg < .35; }
      }
    }
    return false;
  }

  /* ---------- buttons ---------- */
  var SEL = '.et_pb_button, .ec-btn-fill, .ec-btn-outline, .header-contact-btn';
  function setXY(b, e) {
    var r = b.getBoundingClientRect();
    b.style.setProperty('--x', ((e.clientX - r.left) / r.width * 100) + '%');
    b.style.setProperty('--y', ((e.clientY - r.top) / r.height * 100) + '%');
  }
  function initButtons() {
    document.querySelectorAll(SEL).forEach(function (b) {
      if (b.dataset.bhdBtn) return; b.dataset.bhdBtn = '1';
      if (b.classList.contains('et_pb_button')) b.classList.add(onDark(b) ? 'on-dark' : 'on-light');
      if (b.tagName === 'A' && (b.classList.contains('et_pb_button') || b.classList.contains('ec-btn-fill')) && !b.querySelector('.btn-arr, svg')) {
        var lt = b.lastChild;
        if (lt && lt.nodeType === 3) lt.nodeValue = lt.nodeValue.replace(/\s*[→➜⟶]\s*$/, '');
        var s = document.createElement('span'); s.className = 'btn-arr'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = ARROW; b.appendChild(s);
      }
      b.addEventListener('pointerdown', function (e) { setXY(b, e); });
      if (!fine) return;
      b.addEventListener('pointerenter', function (e) { setXY(b, e); });
      if (reduce) return;
      if (!window.BHD_CALM) b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
        b.style.setProperty('--mx', (dx * .18).toFixed(1) + 'px');
        b.style.setProperty('--my', (dy * .28).toFixed(1) + 'px');
      });
      b.addEventListener('pointerleave', function (e) {
        setXY(b, e); b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px');
      });
    });
  }

  /* ---------- mobile menu sheet ---------- */
  function initMenu() {
    var btn = document.getElementById('mobile-menu-btn'), ul = document.getElementById('top-menu');
    if (!btn || !ul) return;
    if (!btn.querySelector('.mm-l')) btn.innerHTML = '<span class="mm-l"></span><span class="mm-l"></span><span class="mm-l"></span>';
    if (!ul.querySelector('.nav-extra')) {
      var li = document.createElement('li'); li.className = 'nav-extra';
      li.innerHTML =
        '<div class="ne-row">' +
          '<span style="display:inline-flex;align-items:center;gap:.5rem;padding:.35rem 0;color:var(--warm-body);font-size:.95rem;font-family:DM Sans,sans-serif"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg><span>bonjour&#64;bhd<span style="display:none">-no-spam</span>asia&#46;com</span></span>' +
          '<a href="https://wa.me/818065151778" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9.5 9.5c.3 1.8 2.2 3.8 4 4.2l1.2-1.1 1.8.9c-.3 1-1.2 1.6-2.2 1.5-3.2-.3-6.3-3.4-6.6-6.6-.1-1 .5-1.9 1.5-2.2l.9 1.8z"/></svg>WhatsApp</a>' +
        '</div>' +
        '<div class="ne-soc">' +
          '<a href="https://www.linkedin.com/in/isabelleclausteixeira/" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5v6M8 7.5h.01M11.5 16.5v-3.5a2.5 2.5 0 0 1 5 0v3.5M11.5 10.5v6"/></svg></a>' +
          '<a href="https://www.instagram.com/isabelleclausteixeira_bhd/" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.2 6.8h.01"/></svg></a>' +
          '<a href="https://www.youtube.com/@IsabelleClausTeixeira" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.5 9.5v5l4.5-2.5z"/></svg></a>' +
          '<a href="https://www.facebook.com/bhdasia/" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" class="fill"><path d="M14 8.5V6.8c0-.8.5-1.3 1.3-1.3H17V2.5h-2.6C11.8 2.5 10.5 4 10.5 6.4v2.1H8v3h2.5V21.5h3.5v-10h2.6l.4-3z"/></svg></a>' +
        '</div>';
      ul.appendChild(li);
    }
    function close() {
      if (!document.body.classList.contains('mobile-nav-open')) return;
      document.body.classList.remove('mobile-nav-open');
      btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open navigation');
    }
    btn.addEventListener('click', function () {
      if (document.body.classList.contains('mobile-nav-open')) {
        var first = ul.querySelector('a'); if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 350);
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && document.body.classList.contains('mobile-nav-open')) { close(); btn.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth > 980) close(); });
  }

  function start() { initButtons(); initMenu(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.bhdInitButtons = initButtons; // for content injected later (event grids, countdown, agents' pages)
})();

/* ════════════════════════════════════════════════════════════════════════
   EVENT PAGES (.evt-hero) INTERACTIVE LAYER — 2026-09-30 (from hummingbeing)
   Reads BHD_EVENTS (defined above) so status and related events never go stale.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  var hero = document.querySelector('.evt-hero');
  if (!hero) return;
  var body = document.body, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || document).querySelectorAll(s)); }
  var EV = window.BHD_EVENTS || [], now = Date.now();
  var here = ((location.pathname.split('/').pop()||'index').replace(/\.html$/i,'')||'index').toLowerCase();
  body.classList.add('evt-live');

  /* hero: parallax + pointer glow */
  var img = $('.evt-hero-img', hero);
  var glow = document.createElement('span'); glow.className = 'ev-glow'; glow.setAttribute('aria-hidden', 'true');
  if (!window.BHD_CALM) hero.insertBefore(glow, $('.evt-hero-inner', hero));
  if (!reduce && !window.BHD_CALM && img) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { tick = false; var y = window.scrollY || 0; if (y < hero.offsetHeight + 200) img.style.setProperty('--ev-py', (y * .2).toFixed(1) + 'px'); });
    }, { passive: true });
    if (fine && !window.BHD_CALM) hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      hero.style.setProperty('--ev-gx', (x * 100).toFixed(1) + '%'); hero.style.setProperty('--ev-gy', (y * 100).toFixed(1) + '%');
      img.style.setProperty('--ev-px', ((.5 - x) * 16).toFixed(1) + 'px');
    });
  }

  /* reveals */
  var io = (!reduce && 'IntersectionObserver' in window) ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('ev-in'); io.unobserve(en.target); } });
  }, { threshold: .08, rootMargin: '0px 0px -5% 0px' }) : null;
  function mark(root) {
    ['.evt-facts-grid > *', '.evt-main > .evt-section', '.evt-sidebar > *', '.related-grid > .rel-card', '.facilitator-card', '.schedule-grid > *', '.included-list > li', '.pricing-cards > *', '.module-path > *', '.session-cards > *'].forEach(function (sel) {
      $$(sel, root).forEach(function (el) {
        if (el.classList.contains('ev-rv') || el.closest('.evt-hero')) return;
        var i = el.parentNode ? [].indexOf.call(el.parentNode.children, el) : 0;
        el.style.setProperty('--ev-d', Math.min(i, 6) * 70 + 'ms');
        el.classList.add('ev-rv');
        if (io) io.observe(el); else el.classList.add('ev-in');
      });
    });
  }
  mark(document);
  setTimeout(function () { $$('.ev-rv:not(.ev-in)').forEach(function (el) { el.classList.add('ev-in'); }); }, 1600);

  /* status for this page */
  var mine = EV.filter(function (e) { return (e.page || '').toLowerCase() === here; });
  var live = mine.filter(function (e) { return !e.soldOut && Date.parse(e.start) > now; }).sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); });
  var status = !mine.length ? '' : live.length ? 'upcoming' : mine.every(function (e) { return e.soldOut; }) ? 'sold' : mine.some(function (e) { return e.soldOut && Date.parse(e.start) > now; }) ? 'sold' : 'past';
  function inDays(t) { var d = Math.ceil((Date.parse(t) - Date.now()) / 864e5); return d <= 1 ? 'Starts tomorrow' : 'Starts in ' + d + ' days'; }
  var label = status === 'upcoming' ? inDays(live[0].start) : status === 'sold' ? 'Sold out' : status === 'past' ? 'This event has passed' : '';
  var badges = $('.evt-hero-top', hero);
  if (label && badges && !/sold|pass|ended|postpon/i.test(badges.textContent) && !$('.ev-status', badges)) {
    var chip = document.createElement('span'); chip.className = 'evt-badge ev-status is-' + status; chip.textContent = label; badges.appendChild(chip);
  }
  if (status === 'past' && !$('.ev-past-note')) {
    var note = document.createElement('div'); note.className = 'ev-past-note';
    note.innerHTML = '<div><p><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5h.01"/></svg>This event has already taken place.</p><a href="events" class="et_pb_button btn-outline">See upcoming events</a></div>';
    var facts = $('.evt-facts'); (facts || hero).parentNode.insertBefore(note, (facts || hero).nextSibling);
  }

  /* live "other upcoming events" */
  var grid = $('.related-grid');
  var seen = {};
  var famPrefix = /^event-certification-2027/.test(here) ? 'event-certification-2027' : '';
  var next = EV.filter(function (e) { var pg = (e.page || '').toLowerCase(); return pg !== here && !(famPrefix && pg.indexOf(famPrefix) === 0) && !e.soldOut && Date.parse(e.end || e.start) > now && e.card; })
    .sort(function (a, b) { return Date.parse(a.start) - Date.parse(b.start); })
    .filter(function (e) { if (seen[e.page]) return false; seen[e.page] = 1; return true; }).slice(0, 3);
  function txt(h) { var d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.trim(); }
  if (grid && next.length) {
    grid.hidden = false;
    var emptyBox = $('.ev-rel-empty', grid.parentNode); if (emptyBox) emptyBox.hidden = true;
    grid.innerHTML = '';
    next.forEach(function (e) {
      var a = document.createElement('a'); a.className = 'rel-card'; a.href = e.page;
      var ri = document.createElement('div'); ri.className = 'rel-img';
      var im = document.createElement('img'); im.src = e.card.img; im.alt = txt(e.card.alt || e.card.title); im.width = 400; im.height = 220; im.loading = 'lazy'; im.decoding = 'async';
      ri.appendChild(im); a.appendChild(ri);
      var b = document.createElement('div'); b.className = 'rel-body';
      var st = document.createElement('strong'); st.textContent = txt(e.card.title);
      var sp = document.createElement('span'); sp.textContent = txt(e.card.date).replace(/\s*·\s*/g, ' · ');
      var w = document.createElement('span'); w.className = 'ev-rel-when'; w.textContent = inDays(e.start);
      b.appendChild(st); b.appendChild(sp); b.appendChild(w); a.appendChild(b); grid.appendChild(a);
    });
    var sec = grid.parentNode;
    if (!$('.ev-rel-all', sec)) { var p = document.createElement('p'); p.className = 'ev-rel-all'; p.innerHTML = '<a href="events" class="et_pb_button btn-outline">See all events</a>'; sec.appendChild(p); }
    mark(sec);
  }

  /* phone booking bar */
  var cta = $('.evt-hero-ctas a.et_pb_button');
  if (cta && status !== 'past' && status !== 'sold') {
    var bar = document.createElement('div'); bar.className = 'ev-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Book this event');
    var t = document.createElement('div'); t.className = 'ev-bar-t';
    var h1 = $('h1', hero), bb = document.createElement('b'); bb.textContent = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : document.title;
    var bs = document.createElement('span'); bs.textContent = label || '';
    t.appendChild(bb); t.appendChild(bs); bar.appendChild(t);
    var btn = cta.cloneNode(true); btn.removeAttribute('id'); delete btn.dataset.bhdBtn; btn.classList.remove('on-dark', 'on-light', 'btn-white', 'btn-white-outline'); $$('.btn-arr', btn).forEach(function (x) { x.remove(); });
    var lbl = btn.textContent.replace(/[→\s]+$/, '').trim();
    if (lbl.length > 16) btn.textContent = /zoom/i.test(lbl) ? 'Join on Zoom' : /waitlist/i.test(lbl) ? 'Waitlist' : 'Register';
    bar.appendChild(btn); body.appendChild(bar);
    var heroOut = false, blockers = 0, seenMap = new Map();
    function upd() { body.classList.toggle('ev-bar-on', heroOut && blockers === 0); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { heroOut = !es[0].isIntersecting; upd(); }).observe(hero);
      var bo = new IntersectionObserver(function (es) { es.forEach(function (en) { seenMap.set(en.target, en.isIntersecting); }); blockers = 0; seenMap.forEach(function (v) { if (v) blockers++; }); upd(); }, { threshold: .15 });
      $$('#register, .evt-reg-card, #main-footer').forEach(function (el) { bo.observe(el); });
    }
  }
  if (window.bhdInitButtons) window.bhdInitButtons();
})();

/* ════════════════════════════════════════════════════════════════════════
   WARM LIGHT THEME — 2026-09-30 (styles in style.css, same heading)
   Heroes are light now: re-tag their buttons, soften the magnetic pull,
   add slow drifting colour from the logo palette behind hero copy.
   ════════════════════════════════════════════════════════════════════════ */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function lightHeroButtons() {
    document.querySelectorAll('.hero .et_pb_button, .page-title-wrap .et_pb_button, .evt-hero .et_pb_button').forEach(function (b) {
      b.classList.remove('on-dark'); b.classList.add('on-light');
    });
  }
  function softenMagnet() {
    document.querySelectorAll('.et_pb_button, .ec-btn-fill, .ec-btn-outline, .header-contact-btn').forEach(function (b) {
      if (b.dataset.warm) return; b.dataset.warm = '1';
      b.addEventListener('pointermove', function () { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }
  function blobs() {
    if (window.BHD_CALM) return;
    if (reduce) return;
    document.querySelectorAll('.hero, .page-title-wrap, .evt-hero').forEach(function (h) {
      if (h.querySelector('.warm-blobs')) return;
      var d = document.createElement('div'); d.className = 'warm-blobs'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<i></i><i></i><i></i>';
      var ov = h.querySelector('.hero-overlay, .page-hero-overlay, .evt-hero-overlay');
      if (ov && ov.nextSibling) h.insertBefore(d, ov.nextSibling); else h.appendChild(d);
    });
  }
  function start() { lightHeroButtons(); softenMagnet(); blobs(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  var wrap = window.bhdInitButtons;
  window.bhdInitButtons = function () { if (wrap) wrap(); lightHeroButtons(); softenMagnet(); };
})();

/* v9 — transparent header only where a dark hero sits under it */
(function () {
  var h = document.getElementById('main-header'); if (!h) return;
  var hero = document.querySelector('.hero, .page-title-wrap, .evt-hero');
  var top = hero ? hero.getBoundingClientRect().top + (window.scrollY || 0) : 999;
  if (!hero || top > 80) h.classList.add('hdr-solid');
})();

/* v11 — animated, interactive dark CTA cards */
(function () {
  var SEL = '.hx-cta, .sv-cta-in, .ab-cta > .ab-wrap, .ev-cta-in, .pt-cta-card, .ct-cta-card, .ct-book, .bio-cta > .container, .cta-strip > .container';
  var INNER = '.hx-cta, .sv-cta-in, .ev-cta-in, .pt-cta-card, .ct-cta-card, .ct-book, .ab-wrap';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function init() {
    if (window.BHD_CALM) return;
    var cards = [].slice.call(document.querySelectorAll(SEL)).filter(function (el) {
      return !(el.matches('.cta-strip > .container') && el.querySelector(INNER));
    });
    cards.forEach(function (card) {
      if (card.classList.contains('v11-card')) return;
      card.classList.add('v11-card');
      var g = document.createElement('span'); g.className = 'v11-glow'; g.setAttribute('aria-hidden', 'true');
      g.innerHTML = '<i></i><i></i><b></b>'; card.insertBefore(g, card.firstChild);
      var tx = 88, ty = 0, cx = 88, cy = 0, raf = 0;
      function paint() {
        card.style.setProperty('--v11x', cx.toFixed(1) + '%'); card.style.setProperty('--v11y', cy.toFixed(1) + '%');
        g.style.transform = 'translate3d(' + ((cx - 50) * .06).toFixed(2) + 'px,' + ((cy - 50) * .06).toFixed(2) + 'px,0)';
      }
      function tick() {
        cx += (tx - cx) * .12; cy += (ty - cy) * .12; paint();
        raf = (Math.abs(tx - cx) > .2 || Math.abs(ty - cy) > .2) ? requestAnimationFrame(tick) : 0;
      }
      card.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = card.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width * 100; ty = (e.clientY - r.top) / r.height * 100;
        if (reduce) { cx = tx; cy = ty; paint(); return; }
        if (!raf) raf = requestAnimationFrame(tick);
      });
      card.addEventListener('pointerenter', function () { card.classList.add('v11-hot'); });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('v11-hot'); tx = 88; ty = 0;
        if (reduce) { cx = tx; cy = ty; paint(); } else if (!raf) raf = requestAnimationFrame(tick);
      });
      if (reduce || !('IntersectionObserver' in window)) return;
      if (card.getBoundingClientRect().top < innerHeight * .9) return;   /* already on screen: no entrance */
      card.classList.add('v11-wait');
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return;
        io.disconnect(); card.classList.remove('v11-wait'); card.classList.add('v11-in');
        setTimeout(function () { card.classList.remove('v11-in'); }, 2900);
      }, { threshold: .18 });
      io.observe(card);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* v11 — auto-advance for every switcher: tabs, rosters, timelines, the partners
   list and horizontal card strips. Moves on every 3s and loops; pauses while the
   visitor hovers, reads (text selected), uses the keyboard in it, or has just
   picked an item; picks up the count again once they leave. */
(function () {
  if (window.BHD_CALM || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var STEP = 3000, HOLD = 6000, units = [];
  window.__bhdAuto = units;
  function vis(el) { return !!(el && el.offsetParent !== null && getComputedStyle(el).visibility !== 'hidden'); }
  function common(a, b) { if (!b) return a; var n = a; while (n && !n.contains(b)) n = n.parentElement; return n || a; }
  function unit(zone, o) {
    var u = { zone: zone, t: 0, hover: false, hold: 0, inView: false, o: o };
    zone.classList.add('ac-zone');
    zone.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') u.hover = true; });
    zone.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') u.hover = false; });
    zone.addEventListener('pointerdown', function () { u.hold = Date.now() + HOLD; u.t = 0; }, true);
    zone.addEventListener('click', function (e) { if (e.isTrusted) { u.hold = Date.now() + HOLD; u.t = 0; } }, true);
    zone.addEventListener('keydown', function () { u.hold = Date.now() + HOLD; u.t = 0; }, true);
    zone.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { u.hold = Date.now() + HOLD; } }, { passive: true });
    zone.addEventListener('touchstart', function () { u.hold = Date.now() + HOLD; u.t = 0; }, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        var e = en[0]; u.inView = e.isIntersecting && (e.intersectionRatio >= .3 || e.intersectionRect.height >= innerHeight * .45);
      }, { threshold: [0, .15, .3, .5, .75, 1] }).observe(zone);
    } else u.inView = true;
    units.push(u); return u;
  }
  function paused(u) {
    if (!u.inView || document.hidden || u.hover || Date.now() < u.hold) return true;
    var f = u.zone.querySelector(':focus-visible'); if (f) return true;
    var s = window.getSelection && getSelection();
    if (s && !s.isCollapsed && s.anchorNode && u.zone.contains(s.anchorNode)) return true;
    return false;
  }
  /* progress line inside the active tab */
  function bar(tab, p) {
    if (!tab) return;
    var b = tab.querySelector(':scope > .ac-prog');
    if (!b) {
      [].forEach.call(document.querySelectorAll('.ac-prog'), function (x) { if (x.parentElement.closest('.ac-zone') === tab.closest('.ac-zone') && x.parentElement !== tab) x.remove(); });
      b = document.createElement('span'); b.className = 'ac-prog'; b.setAttribute('aria-hidden', 'true'); b.innerHTML = '<i></i>';
      tab.classList.add('ac-tab'); tab.appendChild(b);
    }
    b.firstChild.style.transform = 'scaleX(' + p.toFixed(3) + ')';
  }
  /* programmatic click that leaves the URL alone (some tabs write a #hash) */
  function press(el) {
    var href = location.href, st = history.state, y = scrollY;
    el.click();
    if (location.href !== href) { try { history.replaceState(st, '', href); } catch (e) {} }
    if (Math.abs(scrollY - y) > 2) scrollTo(scrollX, y);
  }

  function tabsUnit(list, opt) {
    opt = opt || {};
    var tabs = function () { return [].slice.call(list.querySelectorAll('[role="tab"]')).filter(vis); };
    var first = tabs()[0]; if (!first) return;
    var panel = document.getElementById(first.getAttribute('aria-controls') || '');
    var u = unit(opt.zone || common(list, panel), opt);
    u.ok = function () { return vis(list) && tabs().length > 1 && (!opt.when || opt.when()); };
    u.cur = function () { var t = tabs(), i = t.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; }); return { t: t, i: i < 0 ? 0 : i }; };
    u.show = function (p) { if (opt.bar === false) return; var c = u.cur(); bar(c.t[c.i], p); };
    u.next = function () { var c = u.cur(); press(c.t[(c.i + 1) % c.t.length]); };
  }

  function stripUnit(el) {
    var u = unit(el, {});
    u.ok = function () { return vis(el) && el.scrollWidth > el.clientWidth + 8; };
    u.show = function () {};
    u.next = function () {
      var kids = [].slice.call(el.children).filter(vis); if (!kids.length) return;
      var end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 6;
      if (end) { el.scrollTo({ left: 0, behavior: 'smooth' }); return; }
      var x0 = el.getBoundingClientRect().left, target = null;
      for (var i = 0; i < kids.length; i++) { if (kids[i].getBoundingClientRect().left - x0 > 8) { target = kids[i]; break; } }
      var dx = target ? target.getBoundingClientRect().left - x0 : el.clientWidth;
      el.scrollBy({ left: dx, behavior: 'smooth' });
    };
  }

  function init() {
    /* the homepage pillars had their own 9s one-shot rotation: this engine takes over */
    var pil = document.querySelector('.hx-pil'); if (pil) pil.classList.remove('hx-pil-auto');
    [].forEach.call(document.querySelectorAll('[role="tablist"]'), function (l) {
      if (l.closest('#main-header, #main-footer')) return;
      if (l.matches('.ev-pills, [aria-label^="Filter"]')) return;           /* filters are not slides */
      if (l.matches('.sv-pkg-switch')) { tabsUnit(l, { zone: l.parentElement }); return; } /* phones: one package at a time */
      if (l.matches('.bio-tl-track')) { tabsUnit(l, { bar: false, zone: l.closest('section') || l.parentElement }); return; }
      tabsUnit(l);
    });
    /* partners: list + detail card on wide screens */
    var pw = document.querySelector('.pt-wrap');
    if (pw) {
      var trig = function () { return [].slice.call(pw.querySelectorAll('.pt-trig')).filter(vis); };
      var u = unit(pw, {});
      u.ok = function () { return pw.classList.contains('pt-desk') && trig().length > 1; };
      u.cur = function () { var t = trig(), i = t.findIndex(function (x) { return x.getAttribute('aria-expanded') === 'true'; }); return { t: t, i: i < 0 ? 0 : i }; };
      u.show = function (p) { var c = u.cur(); bar(c.t[c.i], p); };
      u.next = function () { var c = u.cur(); press(c.t[(c.i + 1) % c.t.length]); };
    }
    /* horizontal snap strips (event cards, bio highlights on phones, ...) */
    [].forEach.call(document.querySelectorAll('body *'), function (el) {
      if (el.closest('#main-header, #main-footer, [role="tablist"]') || el.querySelector('[role="tab"]')) return;
      var cs = getComputedStyle(el);
      if (/x|both|inline/.test(cs.scrollSnapType) && /(auto|scroll)/.test(cs.overflowX)) stripUnit(el);
    });
    var last = Date.now();
    setInterval(function () {
      var now = Date.now(), dt = Math.min(now - last, 250); last = now;
      units.forEach(function (u) {
        if (!u.ok()) return;
        if (!paused(u)) u.t += dt;
        if (u.t >= STEP) { u.t = 0; u.next(); }
        u.show(u.t / STEP);
      });
    }, 80);
  }
  if (document.readyState !== 'loading') setTimeout(init, 400);
  else document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 400); });
})();

/* button click ripple (8 Nov 2026): a soft circle grows from the pointer on every button */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.et_pb_button,.ec-btn,.btn-outline,.btn-white,.btn-white-outline,.tn-btn,.header-contact-btn,.form-submit button,#form-btn,.newsletter-form button,.evt-reg-form button';
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest(SEL); if (!b || b.disabled || b.classList.contains('ec-btn-sold')) return;
    var r = b.getBoundingClientRect(), s = document.createElement('span'); s.className = 'bhd-rip';
    s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px';
    s.style.setProperty('--r', Math.ceil(Math.hypot(r.width, r.height) / 6));
    b.appendChild(s); setTimeout(function () { s.remove(); }, 700);
  }, { passive: true });
})();
