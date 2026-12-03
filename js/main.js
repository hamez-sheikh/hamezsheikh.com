(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const root = document.documentElement;
  const main = $('#main');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const clockFormat = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' });
  const themeKey = 'hamez-portfolio-theme-v2';
  const pageNames = new Map($$('.tabs a').map(link => [link.hash.slice(1), link.textContent]));
  let currentHash;
  let routeType;
  let disposeHome;
  const archives = new Map();

  function refreshTheme() {
    const now = new Date();
    const hour = now.getHours();
    const mode = root.dataset.mode;
    const theme = mode === 'auto' ? (hour >= 7 && hour < 19 ? 'day' : 'night') : mode;
    root.dataset.theme = theme;
    $$('.theme button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    const clock = $('#local-clock');
    if (clock) {
      clock.textContent = clockFormat.format(now);
      clock.dateTime = now.toTimeString().slice(0, 5);
      $('#sky-label').textContent = theme === 'day' ? 'Daylight' : 'After dark';
    }
  }

  $('.theme').addEventListener('click', event => {
    const button = event.target.closest('button[data-mode]');
    if (!button) return;
    root.dataset.mode = button.dataset.mode;
    try {
      if (button.dataset.mode === 'auto') sessionStorage.removeItem(themeKey);
      else sessionStorage.setItem(themeKey, button.dataset.mode);
    } catch {}
    refreshTheme();
  });
  setInterval(refreshTheme, 1000);
  document.addEventListener('visibilitychange', refreshTheme);
  window.addEventListener('focus', refreshTheme);
  window.addEventListener('pageshow', refreshTheme);

  const release = $('#release');
  if (portfolio.release && Number.isFinite(Date.parse(portfolio.release))) {
    $('time', release).dateTime = portfolio.release;
    $('time', release).textContent = formatDate(portfolio.release);
    release.hidden = false;
    $('#copyright-year').textContent = portfolio.release.slice(0, 4);
  }

  function parse(hash) {
    const [pathAndFilter, fragment] = (hash.slice(1) || 'home').split(':');
    const [path, search] = pathAndFilter.split('?');
    return { segments: path.split('/'), filter: new URLSearchParams(search).get('filter'), fragment };
  }

  function route(hash) {
    const { segments: [section, kind, slug, day, ...extra], filter, fragment } = parse(hash);
    const result = (html, active, type = 'detail') => ({ html, active, type, fragment });
    if (section === 'contact' && !kind) return { ...result(views.home(), 'home', 'home'), scrollToContact: true };
    if (section === 're-engineering' && !kind) return result(views.mooncake(true), 'projects');
    if (!kind && pageNames.has(section)) {
      const renderer = views[section];
      return result(renderer(filter), section, section);
    }
    if (section === 'projects' && kind && !slug) {
      const project = projects.find(item => item.slug.toLowerCase() === kind);
      if (project) return result(project === projects[0] ? views.mooncake(true) : views.project(project), 'projects');
    }
    if (section === 'logbook' && slug && extra.length === 0) {
      if (kind === 'trips' && slug === 'mooncake-finals' && (!day || ['day-1', 'day-2'].includes(day))) return result(views.finals(day), 'logbook');
      if (!day && kind === 'notes') {
        const index = notes.findIndex(note => note.slug === slug);
        if (index >= 0) return result(views.note(notes[index], index), 'logbook');
      }
      if (!day && kind === 'albums') {
        const index = projects.findIndex(project => project.slug.toLowerCase() === slug);
        if (index >= 0) return result(views.album(projects[index], index), 'logbook');
      }
    }
    const parent = ['logbook', 'projects'].includes(section) ? section : '';
    return result(parent ? views.missing('#' + parent, pageNames.get(parent)) : views.missing(), parent, 'missing');
  }

  history.scrollRestoration = 'manual';
  function savePosition() {
    history.replaceState({ ...history.state, scrollPosition: scrollY }, '');
    if (['projects', 'logbook'].includes(routeType)) archives.set(routeType, { hash: location.hash, y: scrollY });
  }

  function render({ initial = false, restore, filterLabel } = {}) {
    if (location.hash === currentHash) return;
    const next = route(location.hash);
    if (next.scrollToContact) {
      const contactHash = location.hash;
      requestAnimationFrame(() => {
        if (location.hash === contactHash) document.getElementById('contact-block')?.scrollIntoView();
      });
    }
    currentHash = location.hash;
    routeType = next.type;
    disposeHome?.();
    disposeHome = undefined;
    if ($('#preview').open) $('#preview').close();
    if ($('#lightbox').open) $('#lightbox').close();
    main.innerHTML = '<div class="route">' + next.html + '</div>';
    main.dataset.route = next.type;
    if (next.type === 'home') disposeHome = mountHome();
    refreshTheme();

    const h1 = $('h1', main);
    const activePage = pageNames.get(next.active);
    document.title = (next.type === 'missing' ? '404' : activePage && next.type !== 'detail' ? activePage : h1.textContent) + ' | Hamez Sheikh';
    const lead = $('.lead', main);
    $('meta[name=description]').content = lead?.textContent || h1.textContent + ' in Hamez Sheikh’s portfolio.';
    $$('.tabs a').forEach(link => {
      if (link.hash === '#' + next.active) {
        link.setAttribute('aria-current', 'page');
        if ($('.tabs').scrollWidth > $('.tabs').clientWidth) {
          $('.tabs').scrollLeft = link.offsetLeft - $('.tabs').offsetLeft - 12;
        }
      } else link.removeAttribute('aria-current');
    });
    if (!initial) {
      const chip = filterLabel && $$('.filter-bar a').find(link => link.textContent === filterLabel);
      (chip || h1).focus({ preventScroll: true });
    }
    const destination = next.fragment && document.getElementById(next.fragment);
    if (Number.isFinite(restore)) scrollTo(0, restore);
    else if (destination && main.contains(destination)) destination.scrollIntoView();
    else scrollTo(0, 0);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.classList.contains('skip')) {
      main.focus();
      return;
    }
    if (link.hash === location.hash) {
      $('h1', main)?.focus({ preventScroll: true });
      const fragment = parse(link.hash).fragment;
      if (fragment) document.getElementById(fragment)?.scrollIntoView();
      else scrollTo(0, 0);
      return;
    }
    savePosition();
    const archive = link.classList.contains('back') && archives.get(link.hash.slice(1));
    history.pushState({}, '', archive ? archive.hash : link.hash);
    render({ restore: archive ? archive.y : undefined, filterLabel: link.closest('.filter-bar') ? link.textContent : undefined });
  });
  window.addEventListener('popstate', () => render({ restore: history.state?.scrollPosition }));
  window.addEventListener('hashchange', () => render());

  const preloaded = new Set();
  function preload(src) {
    if (!src || preloaded.has(src)) return;
    preloaded.add(src);
    const image = new Image();
    image.src = src;
  }
  function preloadCover(hash) {
    const slug = parse(hash).segments.at(-1);
    const project = projects.find(item => item.slug.toLowerCase() === slug);
    if (project?.cover || project?.images[0]) preload((project.cover || project.images[0])[0]);
  }
  const preloadCases = () => projects.forEach(project => (project.cover || project.images[0]) && preload((project.cover || project.images[0])[0]));
  if ('requestIdleCallback' in window) requestIdleCallback(preloadCases, { timeout: 3000 });
  else setTimeout(preloadCases, 1500);
  for (const type of ['pointerover', 'focusin']) {
    document.addEventListener(type, event => {
      const link = event.target.closest('a[href^="#"]');
      if (link) preloadCover(link.hash);
    });
  }
  main.addEventListener('error', event => {
    if (event.target instanceof HTMLImageElement) {
      const fallback = document.createElement('span');
      fallback.className = 'image-error';
      fallback.textContent = 'Image unavailable: ' + event.target.alt;
      event.target.replaceWith(fallback);
    }
  }, true);

  function rotation(container, button, advance, interval) {
    let paused = false;
    function synchronize() {
      button.hidden = motion.matches;
      button.setAttribute('aria-pressed', String(paused));
      button.textContent = paused ? '▶' : 'Ⅱ';
    }
    function setPaused(value) {
      paused = value;
      synchronize();
    }
    button.onclick = () => setPaused(!paused);
    synchronize();
    motion.addEventListener('change', synchronize);
    const timer = setInterval(() => {
      if (!paused && !motion.matches && !document.hidden && !container.matches(':hover, :focus-within')) advance();
    }, interval);
    return { pause: () => setPaused(true), dispose: () => {
      clearInterval(timer);
      motion.removeEventListener('change', synchronize);
    } };
  }

  function horizontalSwipe(element, handler, disabled = () => false) {
    let start;
    let blockUntil = 0;
    element.addEventListener('touchstart', event => {
      start = event.touches.length === 1 && !disabled() ? event.touches[0] : undefined;
    }, { passive: true });
    element.addEventListener('touchcancel', () => { start = undefined; });
    element.addEventListener('touchend', event => {
      if (!start || event.touches.length || disabled()) return;
      const point = event.changedTouches[0];
      const dx = point.clientX - start.clientX;
      const dy = point.clientY - start.clientY;
      start = undefined;
      if (Math.abs(dx) >= 40 && Math.abs(dx) >= Math.abs(dy) * 1.5) {
        blockUntil = performance.now() + 450;
        handler(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    element.addEventListener('click', event => {
      if (event.detail && performance.now() < blockUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
  }

  function mountHome() {
    let interestIndex = 0;
    let featuredIndex = 0;
    const interest = $('#interest-button');
    const featured = $('#feature-slide');
    const carousel = $('.carousel');
    function advanceInterest() {
      interestIndex = (interestIndex + 1) % portfolio.interests.length;
      const topic = document.createElement('span');
      topic.className = 'text-swap';
      topic.textContent = portfolio.interests[interestIndex];
      interest.firstElementChild.replaceWith(topic);
    }
    function showFeature(index) {
      featuredIndex = (index + projects.length) % projects.length;
      const project = projects[featuredIndex];
      const href = project === projects[0] ? '#projects/mooncake' : projectRoute(project);
      const cover = project.cover || project.images[0];
    featured.innerHTML = `<a class="feature-card ${project.cover ? 'feature-photo' : project === projects[0] ? 'feature-diagram' : ''}" href="${href}">${cover ? image(cover, false) : itemImage(project)}<div><span class="meta">${projectMeta(project)}</span><h3>${project.title} ${arrow}</h3><p>${project.summary}</p></div></a>`;
      $$('[name=feature]')[featuredIndex].checked = true;
      $('#feature-position').textContent = (featuredIndex + 1) + ' / ' + projects.length;
    }
    showFeature(0);
    const topicRotation = rotation($('#interest'), $('#interest-pause'), advanceInterest, 3200);
    const featureRotation = rotation(carousel, $('#feature-pause'), () => showFeature(featuredIndex + 1), 5500);
    interest.addEventListener('click', advanceInterest);
    carousel.addEventListener('change', event => {
      featureRotation.pause();
      showFeature(Number(event.target.value));
    });
    horizontalSwipe(featured, step => {
      featureRotation.pause();
      showFeature(featuredIndex + step);
    });

    let observer;
    const frames = new Set();
    if ('IntersectionObserver' in window && !motion.matches) {
      observer = new IntersectionObserver(entries => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          const value = Number(target.dataset.count);
          const start = performance.now();
          function tick(now) {
            frames.delete(frame);
            const progress = motion.matches ? 1 : Math.min(1, (now - start) / 1600);
            target.textContent = Math.round(value * (1 - (1 - progress) ** 3)) + target.dataset.suffix;
            if (progress < 1) {
              frame = requestAnimationFrame(tick);
              frames.add(frame);
            }
          }
          let frame = requestAnimationFrame(tick);
          frames.add(frame);
        }
      }, { threshold: 0.4 });
      $$('[data-count]').forEach(metric => observer.observe(metric));
    }
    return () => {
      topicRotation.dispose();
      featureRotation.dispose();
      observer?.disconnect();
      frames.forEach(cancelAnimationFrame);
    };
  }

  $$('dialog').forEach(dialog => {
    $('[data-close]', dialog).addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
  });

  const lightbox = $('#lightbox');
  const largeImage = $('#large-image');
  const stage = $('.image-stage');
  let frames = [];
  let frameIndex = 0;
  function showImage(index) {
    frameIndex = (index + frames.length) % frames.length;
    const thumb = frames[frameIndex];
    largeImage.src = thumb.dataset.src;
    largeImage.alt = thumb.dataset.caption;
    $('#image-caption').textContent = thumb.dataset.caption;
    $('#image-counter').textContent = `Frame ${frameIndex + 1} of ${frames.length}`;
    preload(frames[(frameIndex + 1) % frames.length].dataset.src);
    preload(frames[(frameIndex - 1 + frames.length) % frames.length].dataset.src);
    stage.scrollTop = 0;
    resetZoom();
  }
  $('#image-prev').addEventListener('click', () => showImage(frameIndex - 1));
  $('#image-next').addEventListener('click', () => showImage(frameIndex + 1));
  lightbox.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showImage(frameIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });
  stage.addEventListener('click', event => {
    if (event.target === stage) lightbox.close();
  });

  let zoom = 1;
  let zoomStart;
  let pan;
  let offset = 0;
  function setZoom() {
    stage.classList.toggle('zoomed', zoom > 1);
    largeImage.style.transform = `translateY(${offset}px) scale(${zoom})`;
  }
  function resetZoom() {
    zoom = 1;
    offset = 0;
    zoomStart = undefined;
    pan = undefined;
    setZoom();
  }
  function touchDistance(touches) {
    return Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  }
  stage.addEventListener('touchstart', event => {
    if (event.touches.length === 2) zoomStart = { distance: touchDistance(event.touches), zoom };
    if (event.touches.length === 1 && zoom > 1) pan = { y: event.touches[0].clientY, offset };
  }, { passive: true });
  stage.addEventListener('touchmove', event => {
    if (event.touches.length === 2 && zoomStart) {
      event.preventDefault();
      zoom = Math.min(3, Math.max(1, zoomStart.zoom * touchDistance(event.touches) / zoomStart.distance));
    } else if (event.touches.length === 1 && pan) {
      event.preventDefault();
      offset = pan.offset + event.touches[0].clientY - pan.y;
    } else return;
    const limit = (zoom - 1) * largeImage.clientHeight / 2;
    offset = Math.min(limit, Math.max(-limit, offset));
    setZoom();
  }, { passive: false });
  for (const eventName of ['touchend', 'touchcancel']) {
    stage.addEventListener(eventName, () => { zoomStart = undefined; pan = undefined; }, { passive: true });
  }
  horizontalSwipe(stage, step => showImage(frameIndex + step), () => zoom > 1);

  const preview = $('#preview');
  function showPreview(index) {
    const project = projects[index];
    const name = $('#preview-title');
    name.textContent = project.title;
    $('#preview-body').innerHTML = `${itemImage(project)}<p class="meta">${projectMeta(project)}</p><p>${project.summary}</p>${tagList(project.tags)}${cta(projectRoute(project), 'Read case study', true)}`;
    preview.showModal();
  }

  const picks = [
    ['Passionfruit', '#eaa569', '#b76998'],
    ['Controlla', '#4ac6a2', '#ed9d58'],
    ['Hotline Bling', '#fb88b2', '#a789f4'],
    ["God's Plan", '#ebac51', '#6ea4ec'],
    ['One Dance', '#58bbb0', '#db7952'],
    ['Nice For What', '#f4899f', '#b69dec'],
    ["Hold On, We're Going Home", '#c48bdb', '#ed9e75'],
    ['Started From the Bottom', '#78a2c6', '#8bb59a'],
    ['Marvins Room', '#856fbf', '#5b8fbb'],
    ['Jimmy Cooks', '#e17b62', '#e5b458'],
    ['Headlines', '#d2a760', '#8693c4'],
    ['In My Feelings', '#f37c9b', '#f2ab65'],
    ['Too Good', '#5cb5bb', '#b7ce76'],
    ['Find Your Love', '#da79a2', '#867dc8']
  ];
  const music = $('#music-panel');
  const vinyl = $('#music-open');
  const audio = $('#music-audio');
  const seek = $('#music-seek');
  const play = $('#music-play');
  const status = $('#music-status');
  const art = $('#music-art');
  const ambient = $('#music-ambient');
  const meter = $('#music-eq');
  const bars = Array.from(meter.children);
  const unavailable = 'Music is unavailable offline right now.';
  const tracks = new Map();
  const searches = new Map();
  let current = 0;
  let loaded;
  let generation = 0;
  let callbackId = 0;
  let pending = false;
  let playing = false;
  let backgroundStarted = false;
  let context;
  let analyser;
  let frequencies;
  let animation;

  const buttons = picks.map(([name], index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => {
      prepareAudio();
      playPick(index);
    });
    item.append(button);
    $('#music-picks').append(item);
    return button;
  });

  function normalizeTrack(name) {
    return name.toLowerCase().replace(/\(\s*(?:feat\.?|ft\.?)\s+[^)]*\)/g, '').replace(/[^a-z0-9]/g, '');
  }

  function resolveTrack(index) {
    if (searches.has(index)) return searches.get(index);
    const name = picks[index][0];
    const search = new Promise(resolve => {
      const callback = '_hamezMusic' + Date.now() + '_' + ++callbackId;
      const script = document.createElement('script');
      function finish(results) {
        clearTimeout(timeout);
        script.remove();
        delete window[callback];
        if (!Array.isArray(results)) {
          resolve(undefined);
          return;
        }
        const track = results.find(item => item.previewUrl &&
          item.artistName?.toLowerCase().includes('drake') &&
          item.trackName && normalizeTrack(item.trackName) === normalizeTrack(name));
        if (track) tracks.set(index, track);
        else buttons[index].disabled = true;
        updateDebug();
        resolve(track || null);
      }
      const timeout = setTimeout(() => finish(), 8000);
      window[callback] = data => finish(data?.results);
      script.onerror = () => finish();
      script.src = 'https://itunes.apple.com/search?' + new URLSearchParams({
        term: 'drake ' + name, entity: 'song', limit: '10', country: 'US', callback
      });
      document.head.append(script);
    }).then(track => {
      if (track === undefined) searches.delete(index);
      return track;
    });
    searches.set(index, search);
    return search;
  }

  function updateDebug() {
    window.__musicDebug = { current: picks[current][0], resolved: tracks.size, playing, time: audio.currentTime };
  }

  function updateProgress() {
    const seconds = Math.floor(audio.currentTime);
    const hasDuration = Number.isFinite(audio.duration);
    seek.max = hasDuration ? audio.duration : 30;
    seek.disabled = loaded === undefined || !hasDuration;
    seek.value = audio.currentTime;
    const elapsed = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    $('#music-elapsed').textContent = elapsed;
    seek.setAttribute('aria-valuetext', elapsed + ' elapsed');
    updateDebug();
  }

  function updateControls() {
    const action = playing || pending ? 'Pause' : 'Play';
    const label = action + ' ' + picks[current][0] + ' by Drake';
    vinyl.setAttribute('aria-label', label);
    play.setAttribute('aria-label', label);
    play.textContent = action;
    [vinyl, ambient, meter].forEach(element => element.classList.toggle('is-playing', playing));
    updateDebug();
  }

  function showPick(index, track) {
    current = index;
    const [name, color, secondColor] = picks[index];
    $('#music-name').textContent = name;
    ambient.style.setProperty('--music-color', color);
    ambient.style.setProperty('--music-color-secondary', secondColor);
    const artwork = track?.artworkUrl100;
    art.hidden = !artwork;
    if (artwork) art.src = artwork;
    else art.removeAttribute('src');
    $('.disc', vinyl).style.setProperty('--record-label', artwork ? 'url(' + JSON.stringify(artwork) + ')' : 'none');
    buttons.forEach((button, pick) => {
      if (pick === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    updateControls();
  }

  function prepareAudio() {
    if (!context) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        context = new AudioContext();
        const node = context.createAnalyser();
        node.fftSize = 256;
        node.connect(context.destination);
        context.createMediaElementSource(audio).connect(node);
        analyser = node;
        frequencies = new Uint8Array(node.frequencyBinCount);
        context.addEventListener('statechange', syncBars);
      } catch {}
    }
    if (analyser) context.resume().catch(() => {});
  }

  function drawBars() {
    if (!playing || motion.matches || !analyser || context.state !== 'running') return;
    analyser.getByteFrequencyData(frequencies);
    const bins = [2, 5, 10, 20];
    bars.forEach((bar, index) => {
      bar.style.setProperty('--bar-level', .22 + .78 * frequencies[bins[index]] / 255);
    });
    animation = requestAnimationFrame(drawBars);
  }

  function syncBars() {
    cancelAnimationFrame(animation);
    meter.classList.toggle('is-fallback', !analyser || context.state !== 'running');
    if (motion.matches) bars.forEach(bar => bar.style.removeProperty('--bar-level'));
    drawBars();
  }

  function setPlaying(value) {
    playing = value;
    updateControls();
    syncBars();
  }

  function pauseMusic() {
    generation++;
    pending = false;
    audio.pause();
    setPlaying(false);
  }

  async function playPick(start, direction = 1, restart = true) {
    const selection = ++generation;
    pending = true;
    status.textContent = '';
    if (restart || loaded !== start) {
      audio.pause();
      if (loaded !== undefined) audio.currentTime = 0;
      setPlaying(false);
    }
    showPick(start, tracks.get(start));
    for (let offset = 0; offset < picks.length; offset++) {
      const index = (start + offset * direction + picks.length) % picks.length;
      if (buttons[index].disabled) continue;
      const track = tracks.get(index) || await resolveTrack(index);
      if (selection !== generation) return;
      if (!backgroundStarted && track !== undefined) {
        backgroundStarted = true;
        picks.forEach((_, pick) => { if (pick !== index) resolveTrack(pick); });
      }
      if (track === undefined) break;
      if (!track) continue;
      showPick(index, track);
      if (loaded !== index) {
        audio.src = track.previewUrl;
        loaded = index;
        updateProgress();
      }
      try {
        await audio.play();
        if (selection === generation) {
          pending = false;
          updateControls();
        }
      } catch (error) {
        if (selection !== generation) return;
        pending = false;
        status.textContent = error.name === 'NotAllowedError' ? 'Press Play to start the preview.' : unavailable;
        if (error.name !== 'NotAllowedError') loaded = undefined;
        setPlaying(false);
        updateProgress();
      }
      return;
    }
    pending = false;
    status.textContent = unavailable;
    setPlaying(false);
  }

  const panelKey = 'hamez-music-open';
  let musicStarted = false;
  function setMusicExpanded(expanded) {
    vinyl.setAttribute('aria-expanded', String(expanded));
    music.inert = !expanded;
    try { sessionStorage.setItem(panelKey, expanded ? '1' : '0'); } catch {}
  }
  function closeMusicPanel(returnFocus) {
    if (music.inert) return;
    setMusicExpanded(false);
    if (returnFocus) vinyl.focus();
  }

  function togglePlayback() {
    if (playing || pending || !audio.paused) pauseMusic();
    else {
      prepareAudio();
      playPick(current, 1, false);
    }
  }

  function movePick(direction) {
    playPick((current + direction + picks.length) % picks.length, direction);
  }

  vinyl.addEventListener('click', () => {
    const opening = music.inert;
    setMusicExpanded(opening);
    if (opening && !musicStarted) {
      musicStarted = true;
      togglePlayback();
    }
  });
  $('#music-close').addEventListener('click', () => closeMusicPanel(true));
  document.addEventListener('pointerdown', event => {
    if (!music.inert && !event.target.closest('#mini-player')) closeMusicPanel(false);
  });
  try { if (sessionStorage.getItem(panelKey) === '1') setMusicExpanded(true); } catch {}
  play.addEventListener('click', togglePlayback);
  $('#music-prev').addEventListener('click', () => { prepareAudio(); movePick(-1); });
  $('#music-next').addEventListener('click', () => { prepareAudio(); movePick(1); });
  $('#music-stop').addEventListener('click', () => {
    pauseMusic();
    if (loaded !== undefined) audio.currentTime = 0;
    updateProgress();
    status.textContent = '';
    setMusicExpanded(false);
    vinyl.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || music.inert) return;
    closeMusicPanel(music.contains(document.activeElement) || document.activeElement === vinyl);
  });
  seek.addEventListener('input', () => {
    audio.currentTime = Number(seek.value);
    updateProgress();
  });
  audio.addEventListener('playing', () => {
    if (audio.paused) return;
    pending = false;
    status.textContent = '';
    setPlaying(true);
  });
  audio.addEventListener('pause', () => { if (audio.paused) setPlaying(false); });
  audio.addEventListener('ended', () => {
    if (!audio.ended || pending) return;
    setPlaying(false);
    movePick(1);
  });
  audio.addEventListener('error', () => {
    if (!audio.error) return;
    loaded = undefined;
    pending = false;
    status.textContent = unavailable;
    setPlaying(false);
    updateProgress();
  });
  ['timeupdate', 'durationchange', 'emptied'].forEach(event => audio.addEventListener(event, updateProgress));
  motion.addEventListener('change', syncBars);
  showPick(0);

  // FormSubmit (formsubmit.co) AJAX endpoint. The first submission sends an activation email to this address.
  // After activation FormSubmit offers a random alias string that can replace the email in this URL to hide it.
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/hamezsheikhh@gmail.com';

  document.addEventListener('submit', async event => {
    const form = event.target;
    if (form.id !== 'contact-form') return;
    event.preventDefault();
    if (form.hasAttribute('aria-busy')) return;

    const status = $('#contact-status', form);
    const fallback = $('#contact-fallback', form);
    const fields = $$('[required]', form);
    const values = fields.map(field => field.value.trim());
    let firstInvalid;
    status.textContent = '';
    fallback.hidden = true;

    fields.forEach((field, index) => {
      const error = $('#' + field.id + '-error', form);
      field.removeAttribute('aria-invalid');
      error.textContent = '';
      if (!values[index]) {
        error.textContent = 'Please add your ' + field.labels[0].textContent.toLowerCase() + '.';
      } else if (!field.validity.valid) {
        error.textContent = 'That email doesn’t look right.';
      }
      if (error.textContent) {
        field.setAttribute('aria-invalid', 'true');
        firstInvalid ??= field;
      }
    });

    if (firstInvalid) {
      status.textContent = 'Please fix the highlighted fields.';
      firstInvalid.focus();
      return;
    }

    const [first, last, email, message] = values;
    const honey = form.elements.namedItem('_honey').value;
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending...';

    let timeout;
    try {
      if (!honey) {
        if (navigator.onLine === false) throw new Error('Offline');
        const controller = new AbortController();
        timeout = setTimeout(() => controller.abort(), 15000);
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: first + ' ' + last,
            email,
            message,
            _replyto: email,
            _subject: 'New message from hamezsheikh.com',
            _template: 'table',
            _captcha: 'false',
            _honey: honey
          }),
          signal: controller.signal
        });
        const { success } = await response.json();
        if (!response.ok || (success !== true && success !== 'true')) throw new Error('Submission failed');
      }

      form.reset();
      status.textContent = 'Thanks, your message is on its way. I’ll get back to you soon.';
    } catch {
      status.textContent = 'That didn’t send. You can email me at hamezsheikhh@gmail.com instead.';
      fallback.hidden = false;
    } finally {
      clearTimeout(timeout);
      button.textContent = 'Send message';
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
    status.focus();
  });

  document.addEventListener('click', async event => {
    const button = event.target.closest('.copy-email');
    if (!button) return;
    const address = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const input = document.createElement('input');
      const focused = document.activeElement;
      input.className = 'hp';
      input.value = address;
      input.readOnly = true;
      input.tabIndex = -1;
      document.body.append(input);
      try {
        input.select();
        if (!document.execCommand('copy')) return;
      } catch {
        return;
      } finally {
        input.remove();
        focused.focus({ preventScroll: true });
      }
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.append(toast);
    toast.textContent = 'Copied';

    const hint = $('.copy-hint', button) || button;
    const original = hint === button ? 'Copy email' : 'Copy';
    hint.textContent = 'Copied';
    setTimeout(() => {
      toast.remove();
      hint.textContent = original;
    }, 2000);
  });

  main.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-preview')) showPreview(Number(button.dataset.preview));
    if (button.classList.contains('gallery-thumb')) {
      frames = $$('.gallery-thumb', button.closest('.gallery'));
      showImage(frames.indexOf(button));
      lightbox.showModal();
    }
  });

  render({ initial: true });
})();

