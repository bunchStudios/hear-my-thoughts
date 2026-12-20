/* ==========================================================
   Hear My Thoughts — Script
   A temporary space: nothing typed here is retained anywhere
   in this file either — it only ever lives in the DOM until
   the page is closed or the thought is released.
   ========================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  const mobileQuery = window.matchMedia('(max-width: 640px)');

  // ----------------------------------------------------------
  // Scenes, ambience, music, and themes that bundle all three
  // ----------------------------------------------------------

  const SCENES = [
    { id: 'evening-train', type: 'video', src: 'Bg_Assets/BG_primary.mp4', thumb: 'Bg_Assets/thumbs/bg_primary.jpg', label: 'Evening Train', desktopPosition: 'center 60%', mobilePosition: '58% 55%' },
    { id: 'dusk-lake', type: 'video', src: 'Bg_Assets/Video_BG_1.mp4', thumb: 'Bg_Assets/thumbs/video_bg_1.jpg', label: 'Dusk Lake', desktopPosition: 'center 60%', mobilePosition: 'center 55%' },
    { id: 'moonlit-ruins', type: 'video', src: 'Bg_Assets/Video_BG_2.mp4', thumb: 'Bg_Assets/thumbs/video_bg_2.jpg', label: 'Moonlit Ruins', desktopPosition: 'center 55%', mobilePosition: '45% 45%' },
    { id: 'quiet-hill', type: 'image', src: 'Bg_Assets/Static_BG_1.jpg', thumb: 'Bg_Assets/thumbs/static_bg_1.jpg', label: 'Quiet Hill', desktopPosition: 'center 60%', mobilePosition: 'center 65%' },
    { id: 'fireside', type: 'image', src: 'Bg_Assets/8891540.jpg', thumb: 'Bg_Assets/8891540.jpg', label: 'Fireside', desktopPosition: 'center 45%', mobilePosition: '58% 40%' },
  ];

  const AMBIENCE_TRACKS = [
    { id: 'garden', src: 'Audio_file/Ambience/Ambience_Garden.mp3', label: 'Garden' },
    { id: 'ocean', src: 'Audio_file/Ambience/Ambience_Ocean.mp3', label: 'Ocean' },
    { id: 'morning', src: 'Audio_file/Ambience/Ambience_morning.wav', label: 'Morning' },
    { id: 'rain', src: 'Audio_file/Ambience/Ambience_rain.wav', label: 'Rain' },
    { id: 'water-flow', src: 'Audio_file/Ambience/Ambience_water_flow.wav', label: 'Water Flow' },
    { id: 'fire', src: 'Audio_file/Ambience/ambience_fire_crackles.wav', label: 'Fire' },
  ];

  const MUSIC_TRACKS = [
    { id: 'piano-1', src: 'Audio_file/Music/Piano.mp3', label: 'Piano I' },
    { id: 'piano-2', src: 'Audio_file/Music/Piano_2.mp3', label: 'Piano II' },
    { id: 'piano-3', src: 'Audio_file/Music/Piano%20.mp3', label: 'Piano III' },
    { id: 'beethoven', src: 'Audio_file/Music/Beethover%20music.mp3', label: 'Beethoven' },
    { id: 'indian', src: 'Audio_file/Music/Indian.mp3', label: 'Indian' },
  ];

  // Presets bundle a complete environment — scene, ambience, and
  // music together — described gently so they read as moods, not
  // just image thumbnails.
  const THEMES = [
    { sceneId: 'evening-train', ambienceId: 'morning', musicId: 'piano-1', mood: 'Warm · reflective · unhurried' },
    { sceneId: 'dusk-lake', ambienceId: 'ocean', musicId: 'piano-2', mood: 'Still · spacious · quiet' },
    { sceneId: 'moonlit-ruins', ambienceId: 'rain', musicId: 'beethoven', mood: 'Solitary · nocturnal · introspective' },
    { sceneId: 'quiet-hill', ambienceId: 'garden', musicId: null, mood: 'Grounded · open · peaceful' },
    { sceneId: 'fireside', ambienceId: 'fire', musicId: 'indian', mood: 'Warm · sheltered · still' },
  ];

  function findScene(id) { return SCENES.find((s) => s.id === id) || SCENES[0]; }
  function findAmbience(id) { return AMBIENCE_TRACKS.find((a) => a.id === id) || null; }
  function findMusic(id) { return MUSIC_TRACKS.find((m) => m.id === id) || null; }

  const video = document.getElementById('bgVideo');
  const fallback = document.getElementById('bgFallback');
  const videoSource = video ? video.querySelector('source') : null;
  const ambienceAudio = document.getElementById('ambienceAudio');
  const musicAudio = document.getElementById('musicAudio');
  const sceneLabel = document.getElementById('sceneLabel');

  let currentSceneId = 'evening-train';
  let currentAmbienceId = 'morning';
  let currentMusicId = 'piano-1';
  let ambienceEnabled = true;
  let musicEnabled = false;
  // The master switch — audio starts off. Nothing plays until the
  // user explicitly turns it on, regardless of what's selected.
  let isAudioOn = false;

  function useFallback() {
    if (!video || !fallback) return;
    video.style.display = 'none';
    fallback.style.display = 'block';
  }

  function playVideo() {
    if (!video || reducedMotion) {
      useFallback();
      return;
    }
    video.style.display = 'block';
    if (fallback) fallback.style.display = 'none';
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') playPromise.catch(useFallback);
  }

  // Native `loop` should handle this, but some browsers stall on the
  // final frame after a scene cut inside the source file — force it.
  if (video) {
    video.addEventListener('ended', () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    });
  }

  let sceneLabelTimer;
  function showSceneLabel(text) {
    if (!sceneLabel) return;
    sceneLabel.textContent = text;
    sceneLabel.classList.add('visible');
    clearTimeout(sceneLabelTimer);
    sceneLabelTimer = setTimeout(() => sceneLabel.classList.remove('visible'), 1800);
  }

  function fadeAudioTo(el, toVolume, duration) {
    if (!el) return;
    const fromVolume = el.volume;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      el.volume = fromVolume + (toVolume - fromVolume) * t;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function applyObjectPosition(scene) {
    const pos = mobileQuery.matches ? scene.mobilePosition : scene.desktopPosition;
    if (video) video.style.objectPosition = pos;
    if (fallback) fallback.style.objectPosition = pos;
  }

  // Scene is purely visual — switching it never touches ambience
  // or music, so Custom controls stay fully independent.
  function applyScene(sceneId, options) {
    const scene = findScene(sceneId);
    const silent = options && options.silent;
    currentSceneId = scene.id;

    if (fallback && scene.thumb) fallback.src = scene.thumb;
    applyObjectPosition(scene);

    if (scene.type === 'video' && video && videoSource) {
      if (videoSource.getAttribute('src') !== scene.src) {
        videoSource.setAttribute('src', scene.src);
        video.load();
        video.addEventListener('canplay', function onCanPlay() {
          video.removeEventListener('canplay', onCanPlay);
          playVideo();
        });
      } else {
        playVideo();
      }
    } else if (fallback) {
      if (video) video.pause();
      if (video) video.style.display = 'none';
      fallback.src = scene.src;
      fallback.style.display = 'block';
    }

    if (!silent) showSceneLabel(scene.label);
  }

  function applyAmbience(ambienceId, options) {
    const track = findAmbience(ambienceId);
    if (!track || !ambienceAudio) return;
    const silent = options && options.silent;
    currentAmbienceId = track.id;

    if (ambienceAudio.dataset.src !== track.src) {
      ambienceAudio.dataset.src = track.src;
      const wasPlaying = isAudioOn && ambienceEnabled && !ambienceAudio.paused;
      const targetVolume = audioVolumeInput ? audioVolumeInput.value / 100 : 0.2;
      ambienceAudio.pause();
      const source = ambienceAudio.querySelector('source');
      if (source) source.setAttribute('src', track.src);
      ambienceAudio.load();
      if (isAudioOn && ambienceEnabled) {
        ambienceAudio.volume = wasPlaying ? 0 : targetVolume;
        const playPromise = ambienceAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          if (wasPlaying) playPromise.then(() => fadeAudioTo(ambienceAudio, targetVolume, 600)).catch(() => {});
          else playPromise.catch(() => {});
        }
      }
    }

    if (!silent) showSceneLabel(track.label);
  }

  function applyMusic(musicId, options) {
    if (!musicAudio) return;
    const silent = options && options.silent;
    if (!musicId) {
      currentMusicId = null;
      return;
    }
    const track = findMusic(musicId);
    if (!track) return;
    currentMusicId = track.id;

    const wasPlaying = isAudioOn && musicEnabled && !musicAudio.paused;
    musicAudio.pause();
    const source = musicAudio.querySelector('source');
    if (source) source.setAttribute('src', track.src);
    musicAudio.load();
    if (isAudioOn && musicEnabled && wasPlaying) musicAudio.play().catch(() => {});
    if (!silent) showSceneLabel(track.label);
  }

  // A theme configures scene + ambience + music together, but never
  // touches the master audio switch — selecting a mood is not the
  // same as asking for sound.
  function applyTheme(theme, options) {
    applyScene(theme.sceneId, { silent: true });
    ambienceEnabled = true;
    if (audioVolumeInput) audioVolumeInput.disabled = !ambienceEnabled;
    if (ambienceToggle) ambienceToggle.setAttribute('aria-pressed', 'true');
    applyAmbience(theme.ambienceId, { silent: true });

    musicEnabled = Boolean(theme.musicId);
    if (musicVolumeInput) musicVolumeInput.disabled = !musicEnabled;
    if (musicToggle) musicToggle.setAttribute('aria-pressed', String(musicEnabled));
    if (theme.musicId) applyMusic(theme.musicId, { silent: true });

    if (isAudioOn) {
      if (ambienceEnabled) ambienceAudio.play().catch(() => {});
      if (musicEnabled) musicAudio.play().catch(() => {});
      else if (musicAudio) musicAudio.pause();
    }

    if (!(options && options.silent)) showSceneLabel(findScene(theme.sceneId).label);
  }

  // ----------------------------------------------------------
  // Sparkles — a handful of quiet, drifting points of light
  // ----------------------------------------------------------

  const sparkleContainer = document.getElementById('sparkles');
  const SPARKLE_COUNT = 5;
  const SPARKLE_GLYPHS = ['✦', '·', '✧', '·'];
  const SPARKLE_ZONES = [
    [4, 20],
    [80, 96],
  ];

  function createSparkles() {
    if (!sparkleContainer) return;
    for (let i = 0; i < SPARKLE_COUNT; i++) {
      const el = document.createElement('span');
      el.className = 'sparkle';
      el.textContent = SPARKLE_GLYPHS[i % SPARKLE_GLYPHS.length];

      const zone = SPARKLE_ZONES[i % SPARKLE_ZONES.length];
      const left = zone[0] + Math.random() * (zone[1] - zone[0]);
      const top = 10 + Math.random() * 55;
      const size = 6 + Math.random() * 6;
      const dur = 16 + Math.random() * 12;
      const dx = (Math.random() * 16 - 8).toFixed(1);
      const dy = -(6 + Math.random() * 12).toFixed(1);

      el.style.left = left + '%';
      el.style.top = top + '%';
      el.style.setProperty('--size', size + 'px');
      el.style.setProperty('--dur', dur + 's');
      el.style.setProperty('--dx', dx + 'px');
      el.style.setProperty('--dy', dy + 'px');
      el.style.animationDelay = -(Math.random() * dur) + 's';

      sparkleContainer.appendChild(el);
    }
  }

  if (!reducedMotion) createSparkles();

  // ----------------------------------------------------------
  // Gentle parallax — background and content drift oppositely,
  // barely, in response to the mouse. Desktop only.
  // ----------------------------------------------------------

  const bgMedia = document.getElementById('bgMedia');
  const stageCenter = document.querySelector('.stage-center');

  if (!reducedMotion && !isTouch && bgMedia) {
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX / window.innerWidth - 0.5;
      targetY = e.clientY / window.innerHeight - 0.5;
    });

    (function raf() {
      curX += (targetX - curX) * 0.04;
      curY += (targetY - curY) * 0.04;
      bgMedia.style.transform = `translate3d(${curX * -16}px, ${curY * -12}px, 0)`;
      if (stageCenter) stageCenter.style.transform = `translate3d(${curX * 5}px, ${curY * 3}px, 0)`;
      requestAnimationFrame(raf);
    })();
  }

  // ----------------------------------------------------------
  // A soft, synthesized chime — the reward for letting go.
  // No audio file needed; a couple of sine tones is enough.
  // ----------------------------------------------------------

  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    return audioCtx;
  }

  function playReleaseChime() {
    if (!isAudioOn) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    [660, 880].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = now + i * 0.14;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.09, start + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.2);
    });
  }

  function releaseHaptic() {
    if (navigator.vibrate) navigator.vibrate(18);
  }

  // ----------------------------------------------------------
  // Composer — focus mode, and a deliberate way to let go
  // ----------------------------------------------------------

  const textarea = document.getElementById('thought');
  const releaseMessage = document.getElementById('releaseMessage');
  const releaseMessagePrimary = document.getElementById('releaseMessagePrimary');
  const releaseMessageSecondary = document.getElementById('releaseMessageSecondary');
  const releaseProgress = document.getElementById('releaseProgress');
  const releaseGlow = document.getElementById('releaseGlow');
  const releaseLines = document.getElementById('releaseLines');
  const lineMirror = document.getElementById('lineMirror');
  const releaseHold = document.getElementById('releaseHold');
  const releaseHoldFill = document.getElementById('releaseHoldFill');

  const HOLD_MS = 1100;
  // However many lines a thought wraps into, the whole fly-away sequence
  // never takes longer than this — short notes stay unhurried, long ones
  // speed up so the total still lands comfortably under ~5 seconds. The
  // budget is a hard ceiling: there is no per-line minimum, because a
  // floor multiplied by enough lines (a long pasted paragraph) would
  // silently break that ceiling.
  const RELEASE_BUDGET_MS = 3800;
  const RELEASE_MAX_STEP_MS = 1300; // pace for a single short line

  function computeLineStep(lineCount) {
    if (reducedMotion) return 300;
    const n = Math.max(1, lineCount);
    return Math.min(RELEASE_MAX_STEP_MS, RELEASE_BUDGET_MS / n);
  }

  // Gentle, human language — never clinical ("deleted"), never like
  // a form ("submitted"). Each entry is a primary line plus a softer
  // secondary line, read together.
  const SOOTHING_MESSAGES = [
    { primary: "It's okay to leave it here.", secondary: "You don't have to solve everything right now." },
    { primary: "This doesn't need to go any further.", secondary: "You've given it a moment. That's enough." },
    { primary: "You can let this rest now.", secondary: "It doesn't have to follow you from here." },
    { primary: "That's one less thing to hold onto.", secondary: "Whatever's next, this part is done." },
  ];

  let isReleasing = false;
  let holdTimer = null;

  function autosize() {
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
    // Short content (exactly one visual line) stays centered, like the
    // placeholder; once it wraps to a second line it settles into
    // natural left alignment. Uses the same line-wrap measurement as
    // the release animation — scrollHeight alone can't tell, since the
    // tall min-height floor makes 1 line and 4 lines look identical.
    textarea.classList.toggle('is-short', getVisualLines(textarea.value).length <= 1);
  }

  function setWriting(active) {
    document.body.classList.toggle('is-writing', active);
  }

  // Reads back the browser's own line wraps (not just literal \n) so a
  // typed paragraph disappears exactly as it's displayed, line by line.
  function getVisualLines(text) {
    // Guard against a degenerate/zero layout width (e.g. mid-resize or
    // a hidden tab) — measuring against that would wrap every single
    // word onto its own "line" and blow the release timing budget.
    if (!lineMirror || !textarea || textarea.clientWidth < 100) return text.split('\n');
    lineMirror.style.width = textarea.clientWidth + 'px';
    lineMirror.innerHTML = '';

    const lines = [];
    text.split('\n').forEach((para) => {
      if (para.length === 0) {
        lines.push('');
        return;
      }
      const words = para.split(' ');
      const wordEls = [];
      words.forEach((word, wi) => {
        const span = document.createElement('span');
        span.textContent = word;
        lineMirror.appendChild(span);
        wordEls.push(span);
        if (wi < words.length - 1) lineMirror.appendChild(document.createTextNode(' '));
      });

      let currentTop = null;
      let currentLine = [];
      wordEls.forEach((el) => {
        const top = el.offsetTop;
        if (currentTop === null || Math.abs(top - currentTop) < 1) {
          currentTop = top;
          currentLine.push(el.textContent);
        } else {
          lines.push(currentLine.join(' '));
          currentLine = [el.textContent];
          currentTop = top;
        }
      });
      if (currentLine.length) lines.push(currentLine.join(' '));
    });

    return lines;
  }

  let releaseMsgTimer;
  function showReleaseMessage() {
    if (!releaseMessage) return;
    const pair = SOOTHING_MESSAGES[Math.floor(Math.random() * SOOTHING_MESSAGES.length)];
    if (releaseMessagePrimary) releaseMessagePrimary.textContent = pair.primary;
    if (releaseMessageSecondary) releaseMessageSecondary.textContent = pair.secondary;
    clearTimeout(releaseMsgTimer);
    releaseMessage.classList.add('visible');
    releaseMsgTimer = setTimeout(() => releaseMessage.classList.remove('visible'), 3000);
  }

  function updateHoldVisibility() {
    if (!releaseHold) return;
    const hasText = textarea && textarea.value.trim().length > 0;
    releaseHold.classList.toggle('visible', Boolean(hasText) && !isReleasing);
  }

  function triggerReleaseGlow() {
    if (!releaseGlow) return;
    releaseGlow.classList.remove('burst');
    void releaseGlow.offsetWidth; // restart the animation
    releaseGlow.classList.add('burst');
  }

  // Words drift upward one visual line at a time, blurring into the
  // scene, before the composer resets — a deliberate pause, with a
  // small reward at the moment of letting go, not an instant delete.
  function release() {
    if (!textarea || !textarea.value.trim() || isReleasing) return;
    isReleasing = true;
    updateHoldVisibility();
    document.body.classList.add('is-releasing');

    triggerReleaseGlow();
    playReleaseChime();
    releaseHaptic();

    const lines = getVisualLines(textarea.value);
    textarea.classList.add('releasing');

    const step = computeLineStep(lines.length);
    const flyDuration = step * 0.9;

    if (releaseLines) {
      releaseLines.innerHTML = '';
      lines.forEach((line, i) => {
        const el = document.createElement('span');
        el.className = 'flying-line';
        el.textContent = line.length ? line : ' ';
        el.style.animationDuration = flyDuration + 'ms';
        releaseLines.appendChild(el);
        // Each line waits for the one before it to fully vanish first.
        setTimeout(() => el.classList.add('flying'), i * step);
      });
    }

    if (releaseProgress) releaseProgress.classList.add('visible');

    const totalDelay = Math.max(0, lines.length - 1) * step + flyDuration;
    setTimeout(() => {
      textarea.value = '';
      textarea.classList.remove('releasing');
      autosize();
      if (releaseLines) releaseLines.innerHTML = '';
      if (releaseProgress) releaseProgress.classList.remove('visible');
      isReleasing = false;
      setWriting(false);
      document.body.classList.remove('is-releasing');
      updateHoldVisibility();
      showReleaseMessage();
    }, totalDelay);
  }

  if (textarea) {
    textarea.addEventListener('input', () => {
      autosize();
      setWriting(textarea.value.trim().length > 0);
      updateHoldVisibility();
    });
  }

  // Letting go takes a deliberate hold — pointer, touch, or keyboard.
  if (releaseHold && releaseHoldFill) {
    const startHold = (e) => {
      if (isReleasing || !textarea || !textarea.value.trim()) return;
      if (e.cancelable) e.preventDefault();
      releaseHold.classList.add('holding');
      releaseHoldFill.style.transition = 'none';
      releaseHoldFill.style.width = '0%';
      void releaseHoldFill.offsetWidth; // force reflow so the fill restarts from 0
      releaseHoldFill.style.transition = `width ${HOLD_MS}ms linear`;
      releaseHoldFill.style.width = '100%';
      holdTimer = setTimeout(() => {
        releaseHold.classList.remove('holding');
        release();
      }, HOLD_MS);
    };

    const cancelHold = () => {
      clearTimeout(holdTimer);
      holdTimer = null;
      releaseHold.classList.remove('holding');
      releaseHoldFill.style.transition = 'width 0.2s ease';
      releaseHoldFill.style.width = '0%';
    };

    releaseHold.addEventListener('pointerdown', startHold);
    releaseHold.addEventListener('pointerup', cancelHold);
    releaseHold.addEventListener('pointerleave', cancelHold);
    releaseHold.addEventListener('pointercancel', cancelHold);

    // Space, scoped to this control only — Tab keeps its normal,
    // page-wide focus-navigation behavior everywhere, untouched.
    releaseHold.addEventListener('keydown', (e) => {
      if (e.key !== ' ' && e.code !== 'Space') return;
      if (e.repeat) return;
      startHold(e);
    });
    releaseHold.addEventListener('keyup', (e) => {
      if (e.key !== ' ' && e.code !== 'Space') return;
      cancelHold();
    });
    releaseHold.addEventListener('blur', cancelHold);
  }

  autosize();

  // ----------------------------------------------------------
  // Mobile keyboard awareness — the writing area must never be
  // obscured, and the environment quiets further while typing.
  // ----------------------------------------------------------

  if (window.visualViewport) {
    const vv = window.visualViewport;
    let baseHeight = vv.height;
    const stageEl = document.querySelector('.stage');

    function onViewportResize() {
      const shrink = baseHeight - vv.height;
      const keyboardOpen = shrink > 120;
      document.body.classList.toggle('keyboard-open', keyboardOpen);
      if (stageEl) stageEl.style.height = keyboardOpen ? vv.height + 'px' : '';
    }

    vv.addEventListener('resize', onViewportResize);
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        baseHeight = vv.height;
        onViewportResize();
      }, 300);
    });
  }

  mobileQuery.addEventListener('change', () => applyObjectPosition(findScene(currentSceneId)));

  // ----------------------------------------------------------
  // Header controls — mute (master audio) + atmosphere settings
  // ----------------------------------------------------------

  const muteBtn = document.getElementById('muteBtn');

  function applyAudioState() {
    if (muteBtn) {
      muteBtn.setAttribute('aria-pressed', String(isAudioOn));
      muteBtn.setAttribute('aria-label', isAudioOn ? 'Turn sound off' : 'Turn sound on');
    }
    if (!ambienceAudio || !musicAudio) return;
    if (isAudioOn) {
      if (ambienceEnabled) ambienceAudio.play().catch(() => {});
      if (musicEnabled) musicAudio.play().catch(() => {});
    } else {
      ambienceAudio.pause();
      musicAudio.pause();
    }
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      isAudioOn = !isAudioOn;
      applyAudioState();
    });
  }

  // ----------------------------------------------------------
  // Atmosphere — themes (presets) and custom scene/ambience/music
  // ----------------------------------------------------------

  const atmosphereOverlay = document.getElementById('atmosphereOverlay');
  const settingsBtn = document.getElementById('settingsBtn');
  const atmosphereClose = document.getElementById('atmosphereClose');
  const atmosphereBackdrop = document.getElementById('atmosphereBackdrop');
  const themeGrid = document.getElementById('themeGrid');
  const sceneGrid = document.getElementById('sceneGrid');
  const ambienceList = document.getElementById('ambienceList');
  const trackList = document.getElementById('trackList');
  const ambienceToggle = document.getElementById('ambienceToggle');
  const musicToggle = document.getElementById('musicToggle');
  const audioVolumeInput = document.getElementById('audioVolume');
  const musicVolumeInput = document.getElementById('musicVolume');

  function openAtmosphere() {
    if (!atmosphereOverlay) return;
    atmosphereOverlay.classList.add('open');
    atmosphereOverlay.setAttribute('aria-hidden', 'false');
    if (settingsBtn) settingsBtn.setAttribute('aria-expanded', 'true');
  }

  function closeAtmosphere() {
    if (!atmosphereOverlay) return;
    atmosphereOverlay.classList.remove('open');
    atmosphereOverlay.setAttribute('aria-hidden', 'true');
    if (settingsBtn) settingsBtn.setAttribute('aria-expanded', 'false');
  }

  if (settingsBtn) settingsBtn.addEventListener('click', openAtmosphere);
  if (atmosphereClose) atmosphereClose.addEventListener('click', closeAtmosphere);
  if (atmosphereBackdrop) atmosphereBackdrop.addEventListener('click', closeAtmosphere);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAtmosphere();
  });

  function renderThemeGrid() {
    if (!themeGrid) return;
    themeGrid.innerHTML = '';
    THEMES.forEach((theme) => {
      const scene = findScene(theme.sceneId);
      const isActive = currentSceneId === theme.sceneId && currentAmbienceId === theme.ambienceId && currentMusicId === theme.musicId;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'theme-card' + (isActive ? ' active' : '');
      card.setAttribute('aria-label', 'Set the atmosphere to ' + scene.label);

      const img = document.createElement('img');
      img.src = scene.thumb;
      img.alt = '';
      img.loading = 'lazy';

      const text = document.createElement('span');
      text.className = 'theme-card-text';

      const name = document.createElement('span');
      name.className = 'theme-card-name';
      name.textContent = scene.label;

      const mood = document.createElement('span');
      mood.className = 'theme-card-mood';
      mood.textContent = theme.mood;

      text.appendChild(name);
      text.appendChild(mood);
      card.appendChild(img);
      card.appendChild(text);
      card.addEventListener('click', () => {
        applyTheme(theme);
        renderThemeGrid();
        renderSceneGrid();
        renderAmbienceList();
        renderTrackList();
      });
      themeGrid.appendChild(card);
    });
  }

  function renderSceneGrid() {
    if (!sceneGrid) return;
    sceneGrid.innerHTML = '';
    SCENES.forEach((scene) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'scene-card' + (currentSceneId === scene.id ? ' active' : '');
      card.setAttribute('aria-label', 'Switch to ' + scene.label);

      const img = document.createElement('img');
      img.src = scene.thumb;
      img.alt = '';
      img.loading = 'lazy';

      const name = document.createElement('span');
      name.className = 'scene-card-name';
      name.textContent = scene.label;

      card.appendChild(img);
      card.appendChild(name);
      card.addEventListener('click', () => {
        if (currentSceneId === scene.id) return;
        applyScene(scene.id);
        renderSceneGrid();
        renderThemeGrid();
      });
      sceneGrid.appendChild(card);
    });
  }

  function renderAmbienceList() {
    if (!ambienceList) return;
    ambienceList.innerHTML = '';
    AMBIENCE_TRACKS.forEach((track) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'track-row' + (currentAmbienceId === track.id ? ' active' : '');
      const dot = document.createElement('span');
      dot.className = 'track-row-dot';
      const label = document.createElement('span');
      label.textContent = track.label;
      row.appendChild(dot);
      row.appendChild(label);
      row.addEventListener('click', () => {
        if (currentAmbienceId === track.id) return;
        applyAmbience(track.id);
        renderAmbienceList();
        renderThemeGrid();
      });
      ambienceList.appendChild(row);
    });
  }

  function renderTrackList() {
    if (!trackList) return;
    trackList.innerHTML = '';
    MUSIC_TRACKS.forEach((track) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'track-row' + (currentMusicId === track.id ? ' active' : '');
      const dot = document.createElement('span');
      dot.className = 'track-row-dot';
      const label = document.createElement('span');
      label.textContent = track.label;
      row.appendChild(dot);
      row.appendChild(label);
      row.addEventListener('click', () => {
        if (currentMusicId === track.id) return;
        applyMusic(track.id);
        renderTrackList();
        renderThemeGrid();
      });
      trackList.appendChild(row);
    });
  }

  if (ambienceToggle) {
    ambienceToggle.addEventListener('click', () => {
      ambienceEnabled = !ambienceEnabled;
      ambienceToggle.setAttribute('aria-pressed', String(ambienceEnabled));
      if (audioVolumeInput) audioVolumeInput.disabled = !ambienceEnabled;
      if (!isAudioOn || !ambienceAudio) return;
      if (ambienceEnabled) ambienceAudio.play().catch(() => {});
      else ambienceAudio.pause();
    });
  }

  if (musicToggle) {
    musicToggle.addEventListener('click', () => {
      musicEnabled = !musicEnabled;
      musicToggle.setAttribute('aria-pressed', String(musicEnabled));
      if (musicVolumeInput) musicVolumeInput.disabled = !musicEnabled;
      if (!isAudioOn || !musicAudio) return;
      if (musicEnabled) musicAudio.play().catch(() => {});
      else musicAudio.pause();
    });
  }

  if (audioVolumeInput) {
    if (ambienceAudio) ambienceAudio.volume = audioVolumeInput.value / 100;
    audioVolumeInput.disabled = !ambienceEnabled;
    audioVolumeInput.addEventListener('input', () => {
      if (ambienceAudio) ambienceAudio.volume = audioVolumeInput.value / 100;
    });
  }

  if (musicVolumeInput) {
    if (musicAudio) musicAudio.volume = musicVolumeInput.value / 100;
    musicVolumeInput.disabled = !musicEnabled;
    musicVolumeInput.addEventListener('input', () => {
      if (musicAudio) musicAudio.volume = musicVolumeInput.value / 100;
    });
  }

  renderThemeGrid();
  renderSceneGrid();
  renderAmbienceList();
  renderTrackList();
  applyScene(currentSceneId, { silent: true });
  applyObjectPosition(findScene(currentSceneId));
  applyAudioState();
})();
