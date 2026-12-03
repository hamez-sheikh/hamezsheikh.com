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
      button.textContent = paused ? '\u25B6' : '\u2161';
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
    ['Passionfruit', '#eaa569', '#b76998', 'COz9lDCFHjw', 72],
    ['Controlla', '#4ac6a2', '#ed9d58', 'PsW85VbSau0', 81],
    ['Hotline Bling', '#fb88b2', '#a789f4', 'uxpDa-c-4Mc', 33],
    ["God's Plan", '#ebac51', '#6ea4ec', 'm1a_GqJf02M', 89],
    ['One Dance', '#58bbb0', '#db7952', 'FOqKN-ouAUE', 96],
    ['Nice For What', '#f4899f', '#b69dec', '1Jx4Dv269uE', 63],
    ["Hold On, We're Going Home", '#c48bdb', '#ed9e75', 'YO6GumG9UUQ', 18],
    ['Started From the Bottom', '#78a2c6', '#8bb59a', 'RubBzkZzpUA', 10],
    ['Marvins Room', '#856fbf', '#5b8fbb', '5R3lRLUIqMI', 91],
    ['Jimmy Cooks', '#e17b62', '#e5b458', 'V7UgPHjN9qE', 24],
    ['Headlines', '#d2a760', '#8693c4', '6eZDX_CFYmQ', 64],
    ['In My Feelings', '#f37c9b', '#f2ab65', 'SD1tkI5-3dI', 6],
    ['Too Good', '#5cb5bb', '#b7ce76', 'AUhFc013oSw', 127],
    ['Find Your Love', '#da79a2', '#867dc8', 'Xyv4Bjja8yc', 88]
  ];
  const music = $('#music-panel');
  const vinyl = $('#music-open');
  const seek = $('#music-seek');
  const play = $('#music-play');
  const status = $('#music-status');
  const art = $('#music-art');
  const ambient = $('#music-ambient');
  const meter = $('#music-eq');
  const elapsedLabel = $('#music-elapsed');
  const durationLabel = $('#music-duration');
  const unavailable = 'Music is unavailable offline right now.';
  let current = 0;
  let loaded;
  let player;
  let playerReady;
  let generation = 0;
  let pending = false;
  let playing = false;
  let wantsPlayback = false;
  let direction = 1;
  let state = null;
  let time = 0;
  let progressTimer;

  const buttons = picks.map(([name], index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.addEventListener('click', () => playPick(index));
    item.append(button);
    $('#music-picks').append(item);
    return button;
  });

  function loadYouTubeAPI() {
    if (window.YT?.Player) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;
      const script = document.createElement('script');
      function restoreCallback() {
        clearTimeout(timeout);
        if (window.onYouTubeIframeAPIReady === ready) {
          window.onYouTubeIframeAPIReady = previous;
        }
      }
      function ready(...args) {
        restoreCallback();
        try {
          if (typeof previous === 'function') previous.apply(this, args);
        } finally {
          resolve();
        }
      }
      function fail() {
        restoreCallback();
        script.remove();
        reject(new Error(unavailable));
      }
      const timeout = setTimeout(fail, 10000);
      window.onYouTubeIframeAPIReady = ready;
      script.onerror = fail;
      script.src = 'https://www.youtube.com/iframe_api';
      document.head.append(script);
    });
  }

  function getPlayer() {
    if (!playerReady) {
      playerReady = loadYouTubeAPI().then(() => new Promise(resolve => {
        const playerVars = { playsinline: 1, controls: 0, disablekb: 1, rel: 0, modestbranding: 1 };
        if (location.origin !== 'null') playerVars.origin = location.origin;
        new window.YT.Player('music-yt', {
          playerVars,
          events: {
            onReady({ target }) {
              const iframe = target.getIframe();
              iframe.setAttribute('aria-hidden', 'true');
              iframe.tabIndex = -1;
              player = target;
              resolve(player);
            },
            onStateChange: handleStateChange,
            onError: handleVideoError,
            onAutoplayBlocked() {
              if (!wantsPlayback) return;
              wantsPlayback = pending = false;
              status.textContent = 'Press Play to start the song.';
              setPlaying(false);
            }
          }
        });
      })).catch(error => {
        playerReady = undefined;
        throw error;
      });
    }
    return playerReady;
  }

  function updateDebug() {
    const [name, , , videoId] = picks[current];
    window.__musicDebug = { current: name, playing, time, videoId, state, bridging };
  }

  function formatTime(value) {
    const seconds = Math.floor(value);
    return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  }

  function renderProgress(currentTime, duration) {
    time = currentTime;
    seek.max = duration;
    seek.disabled = duration <= 0;
    seek.value = time;
    const elapsed = formatTime(time);
    elapsedLabel.textContent = elapsed;
    durationLabel.textContent = formatTime(duration);
    seek.setAttribute('aria-valuetext', elapsed + ' elapsed');
    updateDebug();
  }

  function updateProgress() {
    if (loaded === current) {
      renderProgress(player.getCurrentTime() || 0, player.getDuration() || 0);
    }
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

  function showPick(index) {
    current = index;
    const [name, color, secondColor, videoId] = picks[index];
    const artwork = 'https://i.ytimg.com/vi/' + videoId + '/hqdefault.jpg';
    $('#music-name').textContent = name;
    ambient.style.setProperty('--music-color', color);
    ambient.style.setProperty('--music-color-secondary', secondColor);
    art.hidden = false;
    art.src = artwork;
    $('.disc', vinyl).style.setProperty('--record-label', 'url(' + JSON.stringify(artwork) + ')');
    buttons.forEach((button, pick) => {
      if (pick === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    updateControls();
  }

  function syncBars() {
    meter.classList.toggle('is-fallback', !motion.matches);
  }

  function setPlaying(value) {
    playing = value;
    clearInterval(progressTimer);
    if (playing) {
      updateProgress();
      progressTimer = setInterval(updateProgress, 250);
    }
    updateControls();
  }

  // YouTube often plays a pre-roll ad (about 35s) before the song. The ad would be heard but not seen,
  // so the player stays muted until the song itself starts, and a 30s iTunes preview fills the gap.
  const bridge = new Audio();
  bridge.preload = 'auto';
  bridge.loop = true;
  const previews = new Map();
  let bridgeTimer;
  let bridging = false;
  let callbackId = 0;
  let retries = 0;
  let songStarted = false;

  function findPreview(index) {
    if (previews.has(index)) return previews.get(index);
    const name = picks[index][0];
    const clean = value => value.toLowerCase().replace(/\(.*?\)|\[.*?\]/g, '').replace(/[^a-z0-9]/g, '');
    const lookup = new Promise(resolve => {
      const callback = '_hamezPreview' + Date.now() + '_' + ++callbackId;
      const script = document.createElement('script');
      const finish = results => {
        clearTimeout(timeout);
        script.remove();
        delete window[callback];
        const track = (results || []).find(item => item.previewUrl &&
          item.artistName?.toLowerCase().includes('drake') && item.trackName && clean(item.trackName) === clean(name));
        resolve(track ? track.previewUrl : null);
      };
      const timeout = setTimeout(() => finish(), 8000);
      window[callback] = data => finish(data?.results);
      script.onerror = () => finish();
      script.src = 'https://itunes.apple.com/search?' + new URLSearchParams({
        term: 'drake ' + name, entity: 'song', limit: '10', country: 'US', callback
      });
      document.head.append(script);
    });
    previews.set(index, lookup);
    lookup.then(url => { if (!url) previews.delete(index); });
    return lookup;
  }

  function stopBridge() {
    clearTimeout(bridgeTimer);
    if (bridging || !bridge.paused) bridge.pause();
    bridging = false;
  }

  function startBridge(index, selection) {
    stopBridge();
    findPreview(index);
    bridgeTimer = setTimeout(async () => {
      const url = await findPreview(index);
      if (!url || songStarted || selection !== generation || state === window.YT?.PlayerState.PLAYING) return;
      bridge.src = url;
      try {
        await bridge.play();
      } catch {
        return;
      }
      if (songStarted || selection !== generation || state === window.YT?.PlayerState.PLAYING) {
        bridge.pause();
        return;
      }
      bridging = true;
      pending = false;
      status.textContent = 'Playing a preview while YouTube gets the full song ready.';
      setPlaying(true);
    }, 2500);
  }

  function handleStateChange({ data }) {
    if (loaded !== current) return;
    state = data;
    const states = window.YT.PlayerState;
    if (data === states.PLAYING) {
      if (!wantsPlayback) {
        player.pauseVideo();
        updateDebug();
        return;
      }
      stopBridge();
      songStarted = true;
      player.unMute();
      pending = false;
      status.textContent = '';
      setPlaying(true);
    } else if (bridging) {
      updateDebug();
    } else if (data === states.PAUSED) {
      setPlaying(false);
      updateProgress();
    } else if (data === states.ENDED && wantsPlayback) {
      movePick(1);
    } else if (data === states.BUFFERING && wantsPlayback) {
      pending = true;
      setPlaying(false);
    } else {
      updateDebug();
    }
  }

  function showUnavailable() {
    stopBridge();
    loaded = undefined;
    state = null;
    wantsPlayback = pending = false;
    status.textContent = unavailable;
    setPlaying(false);
    renderProgress(0, 0);
  }

  function handleVideoError({ data }) {
    if (loaded !== current) return;
    // Error 5 usually means YouTube's pre-roll ad failed, not the song: load the song again
    // (the preview keeps playing meanwhile) and never disable the pick for it.
    if (data === 5 && wantsPlayback && retries < 2) {
      retries++;
      const [, , , videoId, startSeconds] = picks[current];
      player.loadVideoById({ videoId, startSeconds });
      return;
    }
    if (data === 5 && wantsPlayback) {
      movePick(direction);
      return;
    }
    if ([2, 100, 101, 150].includes(data)) {
      buttons[current].disabled = true;
      if (wantsPlayback) {
        movePick(direction);
        return;
      }
    }
    showUnavailable();
  }

  function pauseMusic() {
    generation++;
    wantsPlayback = pending = false;
    stopBridge();
    if (loaded !== undefined) player.pauseVideo();
    setPlaying(false);
    updateProgress();
  }

  async function playPick(index, step = 1, restart = true) {
    const selection = ++generation;
    const next = picks.findIndex((_, offset) =>
      !buttons[(index + offset * step + picks.length) % picks.length].disabled);
    if (next === -1) {
      showUnavailable();
      return;
    }

    index = (index + next * step + picks.length) % picks.length;
    direction = step;
    wantsPlayback = pending = true;
    status.textContent = '';
    const load = restart || loaded !== index;
    if (load) {
      loaded = undefined;
      state = null;
      setPlaying(false);
      renderProgress(0, 0);
    }
    showPick(index);
    startBridge(index, selection);
    try {
      const readyPlayer = player || await getPlayer();
      if (selection !== generation) return;
      if (load) {
        loaded = index;
        retries = 0;
        songStarted = false;
        const [, , , videoId, startSeconds] = picks[index];
        readyPlayer.mute();
        readyPlayer.loadVideoById({ videoId, startSeconds });
      } else {
        readyPlayer.playVideo();
      }
    } catch {
      if (selection === generation) {
        stopBridge();
        showUnavailable();
      }
    }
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
    if (playing || pending) pauseMusic();
    else playPick(current, direction, false);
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
  $('#music-prev').addEventListener('click', () => movePick(-1));
  $('#music-next').addEventListener('click', () => movePick(1));
  $('#music-stop').addEventListener('click', () => {
    generation++;
    wantsPlayback = pending = false;
    stopBridge();
    if (loaded !== undefined) player.stopVideo();
    loaded = undefined;
    state = null;
    setPlaying(false);
    renderProgress(0, 0);
    status.textContent = '';
    setMusicExpanded(false);
    vinyl.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || music.inert) return;
    closeMusicPanel(music.contains(document.activeElement) || document.activeElement === vinyl);
  });
  seek.addEventListener('input', () => {
    if (loaded !== current || seek.disabled) return;
    const value = Number(seek.value);
    player.seekTo(value, true);
    renderProgress(value, Number(seek.max));
  });
  motion.addEventListener('change', syncBars);
  syncBars();
  renderProgress(0, 0);
  showPick(0);
  // Build the hidden YouTube player once the page is idle, so a tap on the vinyl can start the song
  // straight away inside the tap itself (phones block sound that starts later).
  const warmPlayer = () => { getPlayer().catch(() => {}); findPreview(0); };
  if (window.requestIdleCallback) requestIdleCallback(warmPlayer, { timeout: 4000 });
  else setTimeout(warmPlayer, 2500);

  // Contact form: sends in the page through Web3Forms (api.web3forms.com). The access key is meant to be public.
  const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
  const WEB3FORMS_KEY = 'c05906e1-8a75-4b10-9d58-609fd262b680';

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
    const botcheck = form.elements.namedItem('botcheck').checked;
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    button.textContent = 'Sending...';
    status.textContent = 'Sending...';

    let timeout;
    try {
      if (!botcheck) {
        if (!WEB3FORMS_KEY) throw new Error('No key');
        if (navigator.onLine === false) throw new Error('Offline');
        const controller = new AbortController();
        timeout = setTimeout(() => controller.abort(), 15000);
        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: 'POST',
          // Plain form data (no custom headers) keeps this a simple request with no CORS preflight.
          body: Object.entries({
            access_key: WEB3FORMS_KEY,
            name: first + ' ' + last,
            email,
            message,
            subject: 'New message from hamezsheikh.com',
            from_name: 'hamezsheikh.com',
            replyto: email
          }).reduce((data, [key, value]) => (data.append(key, value), data), new FormData()),
          signal: controller.signal
        });
        const result = await response.json();
        if (!response.ok || result.success !== true) throw new Error(result.message || 'Submission failed');
      }
      form.reset();
      status.textContent = 'Message sent. Thanks, I’ll get back to you soon.';
    } catch {
      status.textContent = 'That didn’t send. Please try again, or copy my email below.';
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

