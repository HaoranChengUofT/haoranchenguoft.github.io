(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus();
    }
  });
  const sections = [...document.querySelectorAll('main > section')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll('a').forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, {rootMargin:'-12% 0px -76% 0px', threshold:0});
    sections.forEach(section => observer.observe(section));
  }
  document.querySelector('#current-year').textContent = new Date().getFullYear();

  const photos = {
    'isprs-volunteer-2026': ['Haoran with fellow volunteers and organisers at ISPRS Congress.', 'ISPRS Congress volunteer · Summer 2026. Photo: Frances Leung.'],
    'field-2023': ['Researchers collecting vegetation measurements during the 2023 field campaign.', 'Field campaign · Summer 2023. Photo: Peter Ge.'],
    'field-2024': ['Haoran conducting field measurements in a meadow.', 'Field campaign · Summer 2024. Photo: Ryan Siu.'],
    'ta-award-2024': ['Haoran at the department award ceremony.', 'GGE department award ceremony · Winter 2024. Photo: Peter Ge.'],
    'ggr278-2024': ['Haoran teaching a GGR278 GIS lab tutorial.', 'GGR278 lab tutorial · Fall 2024. Photo: Jenny Cui.'],
    'sage-2024': ['Haoran giving a SAGE guest lecture.', 'SAGE guest lecture · Fall 2024. Photo: Jack Cheng.'],
    'ggr335-2024': ['Haoran leading a GGR335 lab tutorial.', 'GGR335 lab tutorial · Fall 2024. Photo: Carolyne Qiang.'],
    'ggr437-2024': ['Haoran leading a GGR437 lecture.', 'GGR437 lecture · Summer 2024. Photo: Xinyuan Yu.'],
    'lab-dinner-2023': ['Lab members at a restaurant.', 'Lab dinner · Fall 2023. Photo: Haoran Cheng.'],
    'lab-climbing-2024': ['Lab members at an indoor climbing wall.', 'Lab team building activity · Fall 2024. Photo: Haoran Cheng.'],
    'aag-2024': ['Haoran presenting at AAG 2024.', 'Oral presentation at AAG · Winter 2024. Photo: Yuhong He.'],
    'agu-2025': ['Haoran speaking at a podium at AGU 2025.', 'Oral presentation at AGU · Fall 2025. Photo: Song Jiang.'],
    'isprs-talk-2026': ['Haoran giving an oral presentation at ISPRS Congress.', 'Oral presentation at ISPRS · Summer 2026. Photo: Ryan Siu.'],
    'isprs-poster-2026': ['Haoran discussing his research beside an ISPRS poster.', 'Poster presentation at ISPRS · Summer 2026. Photo: Ryan Siu.'],
    'sttpa-2023': ['Conference session co-chairs at STTPA.', 'STTPA conference session co-chair · Fall 2023. Photo: Yuhong He.']
  };
  const dialog = document.querySelector('#photo-dialog');
  let openedFrom = null;
  document.querySelectorAll('[data-photo]').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.photo;
      if (!photos[id]) return;
      if (typeof dialog.showModal !== 'function') { window.open(`assets/${id}.webp`, '_blank', 'noopener'); return; }
      openedFrom = button;
      const img = document.querySelector('#photo-dialog-image');
      img.src = `assets/${id}.webp`; img.alt = photos[id][0];
      document.querySelector('#photo-dialog-caption').textContent = photos[id][1];
      dialog.showModal(); document.body.classList.add('dialog-open');
    });
  });
  document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); if (openedFrom) openedFrom.focus(); });

  const controls = document.querySelector('.publication-controls');
  const publications = [...document.querySelectorAll('.publication')];
  const search = document.querySelector('.publication-search input');
  let category = 'all';
  function filterPublications() {
    const query = search.value.trim().toLowerCase();
    let shown = 0;
    publications.forEach(publication => {
      const match = (category === 'all' || publication.dataset.category === category) && publication.textContent.toLowerCase().includes(query);
      publication.hidden = !match; if (match) shown++;
    });
    document.querySelectorAll('.publication-group').forEach(group => { group.hidden = ![...group.querySelectorAll('.publication')].some(item => !item.hidden); });
    document.querySelector('.search-empty').hidden = shown > 0;
    document.querySelector('#publication-status').textContent = `${shown} ${shown === 1 ? 'publication' : 'publications'} shown.`;
  }
  controls.hidden = false;
  controls.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    controls.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button; item.classList.toggle('selected', selected); item.setAttribute('aria-pressed', String(selected));
    });
    filterPublications();
  }));
  search.addEventListener('input', filterPublications);
  filterPublications();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const heroPhotos = [
    [
        "field-2023",
        "Field campaign · Summer 2023",
        "Photo: Peter Ge",
        "The team sampling vegetation during a field campaign."
    ],
    [
        "aag-2024",
        "AAG presentation · Winter 2024",
        "Photo: Yuhong He",
        "Haoran giving a research presentation at AAG."
    ],
    [
        "ggr437-2024",
        "GGR437 lecture · Summer 2024",
        "Photo: Xinyuan Yu",
        "Haoran teaching Cloud-Based Image Analysis."
    ],
    [
        "field-2024",
        "Field campaign · Summer 2024",
        "Photo: Ryan Siu",
        "Haoran taking measurements during a field campaign."
    ],
    [
        "agu-2025",
        "AGU presentation · Fall 2025",
        "Photo: Song Jiang",
        "Haoran presenting at the AGU meeting in December 2025."
    ],
    [
        "isprs-talk-2026",
        "ISPRS presentation · Summer 2026",
        "Photo: Ryan Siu",
        "Haoran presenting at ISPRS Congress 2026."
    ],
    [
        "isprs-poster-2026",
        "ISPRS poster · Summer 2026",
        "Photo: Ryan Siu",
        "Haoran discussing his urban vegetation poster."
    ]
];
  function photoUrl(id) { return `assets/${id}.webp`; }
  function makeCarousel({container,total,render,previous,next,play,position,interval,announcement,announce,kind='photo'}) {
    let index=0, timer=null, paused=reducedMotion.matches, hovered=false, focused=false;
    const controls=play.closest('.carousel-controls'); controls.hidden=false;
    function updateTimer() {
      if(timer!==null) { clearInterval(timer); timer=null; }
      if(!paused && !hovered && !focused && !document.hidden) {
        timer=setInterval(()=>{if(!dialog.open) show(index+1,false)},interval);
      }
      play.textContent=paused?'Play':'Pause';
      play.setAttribute('aria-label',`${paused?'Play':'Pause'} ${kind} slideshow`);
    }
    function show(nextIndex,manual=true) {
      index=(nextIndex+total)%total; render(index);
      position.textContent=`${index+1} / ${total}`;
      if(manual && announcement) announcement.textContent=announce?announce(index):`Student comment ${index+1} of ${total}.`;
      if(manual) updateTimer();
    }
    previous.addEventListener('click',()=>show(index-1));
    next.addEventListener('click',()=>show(index+1));
    play.addEventListener('click',()=>{paused=!paused;updateTimer()});
    container.addEventListener('mouseenter',()=>{hovered=true;updateTimer()});
    container.addEventListener('mouseleave',()=>{hovered=false;updateTimer()});
    container.addEventListener('focusin',()=>{focused=true;updateTimer()});
    container.addEventListener('focusout',event=>{focused=container.contains(event.relatedTarget);updateTimer()});
    container.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'||event.key==='ArrowRight') {event.preventDefault();show(index+(event.key==='ArrowLeft'?-1:1));}
    });
    document.addEventListener('visibilitychange',updateTimer);
    reducedMotion.addEventListener('change',event=>{if(event.matches)paused=true;updateTimer()});
    show(0,false); updateTimer(); return {show};
  }
  const hero=document.querySelector('.hero-carousel');
  if(hero) {
    const controller=makeCarousel({container:hero,total:heroPhotos.length,
      render:index=>{
        const [id,label,credit,alt]=heroPhotos[index];
        const image=document.querySelector('#hero-photo-image'); image.src=photoUrl(id);image.alt=alt;
        document.querySelector('#hero-photo-open').dataset.photo=id;
        document.querySelector('#hero-photo-label').textContent=label;
        document.querySelector('#hero-photo-credit').textContent=credit;
        hero.querySelectorAll('[data-hero-index]').forEach(button=>{const selected=Number(button.dataset.heroIndex)===index;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
      },previous:hero.querySelector('[data-hero-prev]'),next:hero.querySelector('[data-hero-next]'),play:hero.querySelector('[data-hero-play]'),position:document.querySelector('#hero-photo-position'),interval:2500});
    hero.querySelectorAll('[data-hero-index]').forEach(button=>button.addEventListener('click',()=>controller.show(Number(button.dataset.heroIndex))));
  }

  const teachingPhotos = [["ggr335-2024", "GGR335 lab tutorial · Fall 2024", "Photo: Carolyne Qiang", "Haoran explaining a remote sensing workflow in a lab tutorial."], ["ggr278-2024", "GGR278 lab tutorial · Fall 2024", "Photo: Jenny Cui", "Haoran teaching a GGR278 GIS lab tutorial."], ["sage-2024", "SAGE guest lecture · Fall 2024", "Photo: Jack Cheng", "Haoran giving a guest lecture to the UTM Student Association of Geography and Environment."]];
  const teaching=document.querySelector('.teaching-photo-carousel');
  if(teaching) {
    const controller=makeCarousel({container:teaching,total:teachingPhotos.length,kind:'teaching photo',
      render:index=>{
        const [id,label,credit,alt]=teachingPhotos[index];
        const img=document.querySelector('#teaching-photo-image');img.src=photoUrl(id);img.alt=alt;
        document.querySelector('#teaching-photo-open').dataset.photo=id;
        document.querySelector('#teaching-photo-label').textContent=label;
        document.querySelector('#teaching-photo-credit').textContent=credit;
        teaching.querySelectorAll('[data-teaching-index]').forEach(button=>{const selected=Number(button.dataset.teachingIndex)===index;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));});
      },previous:teaching.querySelector('[data-teaching-prev]'),next:teaching.querySelector('[data-teaching-next]'),play:teaching.querySelector('[data-teaching-play]'),position:document.querySelector('#teaching-photo-position'),interval:2500});
    teaching.querySelectorAll('[data-teaching-index]').forEach(button=>button.addEventListener('click',()=>controller.show(Number(button.dataset.teachingIndex))));
  }

  const quoteCarousel=document.querySelector('.testimonial-carousel');
  if(quoteCarousel) {
    const slides=[...quoteCarousel.querySelectorAll('.testimonial-slide')];
    makeCarousel({container:quoteCarousel,kind:'student comment',total:Math.ceil(slides.length/3),render:index=>slides.forEach((slide,i)=>{slide.hidden=Math.floor(i/3)!==index}),previous:quoteCarousel.querySelector('[data-quote-prev]'),next:quoteCarousel.querySelector('[data-quote-next]'),play:quoteCarousel.querySelector('[data-quote-play]'),position:document.querySelector('#quote-position'),interval:10000,announcement:document.querySelector('#quote-announcement'),announce:index=>`Student comments ${index*3+1}–${Math.min(index*3+3,slides.length)} of ${slides.length}.`});
  }
  const droneVideo=document.querySelector('#drone-video');
  if(droneVideo) {
    let inView=false, pausedByUser=false;
    droneVideo.muted=true;
    if('IntersectionObserver' in window) {
      droneVideo.autoplay=false;droneVideo.pause();
      const updatePlayback=()=>{
        if(inView&&!document.hidden&&!reducedMotion.matches&&!pausedByUser)droneVideo.play().catch(()=>{});
        else if(!inView||document.hidden||reducedMotion.matches)droneVideo.pause();
      };
      droneVideo.addEventListener('pause',()=>{if(inView&&!document.hidden&&!reducedMotion.matches)pausedByUser=true;});
      droneVideo.addEventListener('play',()=>{pausedByUser=false;});
      const videoObserver=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;updatePlayback();},{threshold:0.2});
      videoObserver.observe(droneVideo);
      document.addEventListener('visibilitychange',updatePlayback);
      reducedMotion.addEventListener('change',updatePlayback);
    } else if(reducedMotion.matches) {droneVideo.autoplay=false;droneVideo.pause();}
  }

})();
