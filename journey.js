(() => {
  const gallery = document.querySelector('#journey');
  if (!gallery) return;

  const chapters = [
    {
      name: 'Presentations',
      moments: [
        {
          file: 'internship-presentation', title: 'Internship presentation',
          caption: 'Presenting Incident Copilot and Gatekeeper at JECRC University.',
          alt: 'Parigyan presenting his final internship project beside a classroom screen',
          position: '50% 43%',
        },
        {
          file: 'vakeelg-walkthrough', title: 'VakeelG walkthrough',
          caption: 'Walking through how our AI-powered legal assistant works with the team.',
          alt: 'The VakeelG team alongside a slide explaining the app',
        },
        {
          file: 'vakeelg-team', title: 'The VakeelG team',
          caption: 'The team behind our AI-powered legal assistant, with the app and source code on display.',
          alt: 'Four VakeelG teammates holding laptops with the project and source code',
          position: '50% 54%',
        },
        {
          file: 'campus-stage', title: 'On stage at JECRC',
          caption: 'A moment on the microphone at a university event. Photo by Maverick Club.',
          alt: 'Parigyan holding a microphone during a campus event',
          position: '50% 25%',
        },
      ],
    },
    {
      name: 'Campus life',
      moments: [
        {
          file: 'campus-portrait', title: 'Campus portrait',
          caption: 'On the lawn in front of the campus buildings.',
          alt: 'Parigyan smiling in a white shirt in front of a red brick campus building',
          position: '50% 72%',
        },
        {
          file: 'data-structures-study', title: 'Data structures study session',
          caption: 'A group study session on sorting, stacks, and queues.',
          alt: 'Classmates working around a table in front of a whiteboard with data structures notes',
          ringRatio: '2 / 1',
        },
        {
          file: 'campus-classmates', title: 'With my classmates',
          caption: 'A group photo on the brick steps.',
          alt: 'A large group of classmates posing together on outdoor brick steps',
          ringRatio: '16 / 10',
        },
      ],
    },
    {
      name: 'Coding',
      moments: [
        {
          file: 'coding-workspace', title: 'At my desk',
          caption: 'Working through code and terminal output at my dual-screen setup.',
          alt: 'Parigyan wearing headphones at a desk with code on two screens',
        },
        {
          file: 'coding-at-the-laptop', title: 'Focused coding session',
          caption: 'A quiet stretch of coding at the laptop.',
          alt: 'Parigyan typing on a sticker-covered laptop at a table',
          position: '50% 40%',
        },
        {
          file: 'cafe-workspace', title: 'Coding away from my desk',
          caption: 'Working on a laptop by the window.',
          alt: 'An open code editor on a laptop in a bright room',
          position: '50% 70%',
        },
        {
          file: 'cafe-coding-video', video: 'cafe-coding', title: 'Coding session on video',
          caption: 'A short clip from a laptop coding session.',
          alt: 'A short video of Parigyan working in a code editor on a laptop',
        },
        {
          file: 'mcp-workspace', title: 'Working through MCP',
          caption: 'Following an MCP server walkthrough with the code open alongside it.',
          alt: 'An MCP server diagram above a laptop showing source code',
          position: '50% 62%',
        },
        {
          file: 'night-workspace', title: 'Late-night debugging',
          caption: 'Logs, code, and a backlit keyboard after dark.',
          alt: 'Two lit screens and a red keyboard in a dark workspace',
        },
        {
          file: 'classroom-lab', title: 'In the classroom lab',
          caption: 'Coding during a hands-on classroom session.',
          alt: 'A laptop running a code editor in a university classroom',
          position: '50% 71%',
        },
        {
          file: 'coding-on-the-train', title: 'Coding on the train',
          caption: 'Keeping the editor open while travelling.',
          alt: 'A black-and-white photo of a laptop running a code editor on a train',
          position: '50% 81%',
        },
      ],
    },
    {
      name: 'Project milestones',
      moments: [
        {
          file: 'internship-report', title: 'The final internship report',
          caption: 'Incident Copilot and Gatekeeper, submitted at JECRC University in June 2026.',
          alt: 'The bound Incident Copilot and Gatekeeper report held in front of the JECRC campus',
          position: '50% 65%',
        },
        {
          file: 'project-discussion', title: 'A project discussion',
          caption: 'Talking through the work with the code and notes open.',
          alt: 'Two people discussing a project with laptops and a notebook on the table',
        },
        {
          file: 'animated-display', video: 'animated-display', title: 'Animated display demo',
          caption: 'A small display changes expressions on the workbench.',
          alt: 'A wired electronic display with a blue face that opens its eyes',
          position: '50% 53%',
        },
      ],
    },
    {
      name: 'Work moments',
      moments: [
        {
          file: 'globallogic-video-call', title: 'GlobalLogic video call',
          caption: 'A group call with the GlobalLogic team.',
          alt: 'Parigyan in the top-left tile of a GlobalLogic group video call',
          position: 'left center',
        },
        {
          file: 'workday-portrait', title: 'Mirror portrait',
          caption: 'A moment away from the desk.',
          alt: 'Parigyan taking a mirror photo in a light blue shirt and dark trousers',
          position: '50% 43%',
        },
      ],
    },
    {
      name: 'Events & visits',
      moments: [
        {
          file: 'ai-impact-summit', title: 'India AI Impact Summit 2026',
          caption: 'At the India AI Impact Summit, in front of the flags.',
          alt: 'Parigyan in front of international flags and the India AI Impact Summit 2026 sign',
          position: '50% 74%',
        },
        {
          file: 'ai-agriculture-exhibit', title: 'AI for agriculture',
          caption: 'Exploring the AI for Agriculture exhibits at the summit.',
          alt: 'Parigyan standing in front of an AI for Agriculture exhibition booth',
          position: '50% 48%',
        },
        {
          file: 'rcat', title: 'At R-CAT',
          caption: 'Outside the Rajasthan Centre of Advanced Technology.',
          alt: 'Parigyan outside the Rajasthan Centre of Advanced Technology building',
          position: '50% 71%',
        },
        {
          file: 'rcat-group', title: 'R-CAT group photo',
          caption: 'A group photo outside the Rajasthan Centre of Advanced Technology.',
          alt: 'A large group posing outside the blue glass R-CAT building',
          ringRatio: '20 / 9',
        },
      ],
    },
  ];

  const filters = [{name: 'All', moments: chapters.flatMap(chapter => chapter.moments)}, ...chapters];
  const shell = gallery.querySelector('.journey-gallery');
  const chapterList = gallery.querySelector('.journey-chapters');
  const viewButtons = [...gallery.querySelectorAll('.journey-views button')];
  const stage = gallery.querySelector('.journey-stage');
  const status = gallery.querySelector('.journey-status');
  const [previous, next] = gallery.querySelectorAll('.journey-arrows button');
  const rotationButton = gallery.querySelector('.journey-rotation');
  const dialog = gallery.querySelector('.journey-dialog');
  const dialogPhoto = dialog.querySelector('img');
  const dialogVideo = dialog.querySelector('video');
  const dialogTitle = dialog.querySelector('h3');
  const dialogDescription = dialog.querySelector('.journey-dialog-description');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compactRing = window.matchMedia('(max-width: 700px)');
  const videoPreviews = new Map();

  let moments = [];
  let cards = [];
  let selectedIndex = 0;
  let position = 0;
  let destination = 0;
  let radius = 0;
  let perspective = 1700;
  let angleStep = .68;
  let frame = 0;
  let drag = null;
  let suppressClickUntil = 0;
  let rotationFrame = 0;
  let rotationTime = 0;
  let rotationEnabled = !reducedMotion.matches;
  let stageVisible = false;
  let stageHovered = false;
  let stageFocused = false;

  const isRing = () => shell.dataset.view === 'ring';
  const wrap = value => ((value % moments.length) + moments.length) % moments.length;
  const offsetFromCenter = value => wrap(value + moments.length / 2) - moments.length / 2;

  const chapterButtons = filters.map((chapter, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = chapter.name;
    button.setAttribute('aria-controls', 'journey-stage');
    button.addEventListener('click', () => selectChapter(index));
    return button;
  });
  chapterList.append(...chapterButtons);

  function paintRing() {
    if (!isRing()) return;
    const compact = compactRing.matches;
    const gap = !compact && moments.length > 3 ? .5 : 0;
    const step = compact ? .92 : angleStep;
    const visibleLimit = compact ? step * Math.min(1.48, moments.length / 2) : Math.PI;
    for (const [index, card] of cards.entries()) {
      const angle = offsetFromCenter(index - position - gap) * step;
      const distance = Math.abs(angle);
      card.classList.toggle('is-visible', distance < visibleLimit);
      if (distance >= visibleLimit) continue;

      const cosine = Math.cos(angle);
      const x = radius * Math.sin(angle);
      const z = radius * (cosine - 1);
      const frontFacesCamera = (perspective + radius) * cosine >= radius;
      const face = compact || frontFacesCamera ? angle : angle - Math.sign(angle) * Math.PI;
      const fade = Math.min(1, (visibleLimit - distance) * (compact ? 1.45 : 5));
      card.style.setProperty('--ring-transform',
        `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${face}rad)`);
      card.style.setProperty('--ring-depth', String(Math.round(1000 * (1 + cosine))));
      card.style.setProperty('--ring-opacity', String(fade));
    }
    syncVideoPreviews();
  }

  function updateSelection(announce = true) {
    const moment = moments[selectedIndex];
    if (announce) status.textContent = `${moment.title}. ${selectedIndex + 1} of ${moments.length}.`;
    cards.forEach((card, index) => {
      const front = index === selectedIndex || (!compactRing.matches && index === wrap(selectedIndex + 1));
      card.tabIndex = isRing() && !front ? -1 : 0;
    });
  }

  function rotate(time) {
    const elapsed = rotationTime ? Math.min(time - rotationTime, 64) : 0;
    rotationTime = time;
    // Ease past the center of each phone-sized panel so it has time to be seen.
    const distanceFromCenter = Math.abs(position - Math.round(position));
    const mobileSpeed = (0.56 + 2.4 * Math.sin(Math.PI * distanceFromCenter) ** 4) / 4900;
    const speed = compactRing.matches ? mobileSpeed : .68 / (4400 * angleStep);
    position = wrap(position + elapsed * speed);
    destination = Math.round(position);
    const index = wrap(destination);
    if (index !== selectedIndex) {
      selectedIndex = index;
      updateSelection(false);
    }
    paintRing();
    rotationFrame = requestAnimationFrame(rotate);
  }

  function syncRotation() {
    const playing = rotationEnabled && isRing() && stageVisible && !document.hidden &&
      !stageHovered && !stageFocused && !drag && !dialog.open && !frame;
    if (playing) {
      if (!rotationFrame) rotationFrame = requestAnimationFrame(rotate);
    } else {
      cancelAnimationFrame(rotationFrame);
      rotationFrame = rotationTime = 0;
    }
    syncVideoPreviews();
  }

  function syncVideoPreviews() {
    const previewsAllowed = isRing() && stageVisible && !document.hidden && !dialog.open &&
      (!reducedMotion.matches || rotationEnabled);
    for (const [card, preview] of videoPreviews) {
      const shouldPlay = previewsAllowed && card.classList.contains('is-visible');
      if (shouldPlay === preview.playing) continue;
      preview.playing = shouldPlay;
      if (shouldPlay) {
        // Keep the regular poster visible if the browser blocks muted playback.
        preview.video.play().catch(() => {});
      } else {
        preview.video.pause();
      }
    }
  }

  function updateRotationButton() {
    const label = rotationEnabled ? 'Pause rotation' : 'Play rotation';
    rotationButton.setAttribute('aria-label', label);
    rotationButton.title = label;
    rotationButton.textContent = rotationEnabled ? 'Ⅱ' : '▶';
    syncRotation();
  }

  function moveTo(target) {
    cancelAnimationFrame(frame);
    frame = 0;
    destination = target;
    selectedIndex = wrap(target);
    updateSelection();
    const start = position;
    if (reducedMotion.matches || start === target) {
      position = destination = selectedIndex;
      paintRing();
      syncRotation();
      return;
    }
    const started = performance.now();
    const animate = time => {
      const progress = Math.min(1, (time - started) / 410);
      position = start + (target - start) * (1 - (1 - progress) ** 3);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
        position = destination = selectedIndex;
        syncRotation();
      }
      paintRing();
    };
    frame = requestAnimationFrame(animate);
    syncRotation();
  }

  function openMoment(index) {
    const moment = moments[index];
    const preview = `assets/journey/${moment.file}.webp`;
    dialogTitle.textContent = moment.title;
    dialogDescription.textContent = moment.caption;
    dialogPhoto.hidden = Boolean(moment.video);
    dialogVideo.hidden = !moment.video;
    if (moment.video) {
      dialogVideo.src = `assets/journey/${moment.video}.mp4`;
      dialogVideo.poster = preview;
      dialogVideo.setAttribute('aria-label', moment.alt);
    } else {
      dialogPhoto.src = preview;
      dialogPhoto.alt = moment.alt;
    }
    dialog.showModal();
    syncRotation();
  }

  function createCard(moment, index) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'journey-card';
    card.setAttribute('aria-label', `Open ${moment.video ? 'video' : 'photo'}: ${moment.title}`);

    const image = document.createElement('img');
    image.src = `assets/journey/${moment.file}.webp`;
    image.alt = '';
    image.loading = index < 3 ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.draggable = false;
    if (moment.position) image.style.setProperty('--journey-position', moment.position);
    if (moment.ringRatio) image.style.setProperty('--journey-ring-ratio', moment.ringRatio);

    const label = document.createElement('span');
    label.className = 'journey-card-title';
    label.textContent = moment.title;
    const open = document.createElement('span');
    open.className = 'journey-card-open mono';
    open.setAttribute('aria-hidden', 'true');
    open.textContent = moment.video ? '▶' : '⤢';
    card.append(image, label, open);

    if (moment.video) {
      const video = document.createElement('video');
      video.className = 'journey-card-video';
      video.src = `assets/journey/${moment.video}.mp4`;
      video.poster = image.src;
      video.preload = 'none';
      video.defaultMuted = video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute('aria-hidden', 'true');
      if (moment.position) video.style.setProperty('--journey-position', moment.position);
      card.insertBefore(video, label);
      videoPreviews.set(card, {video, playing: false});
    }

    card.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClickUntil) return;
      if (!isRing()) selectedIndex = index;
      openMoment(index);
    });
    return card;
  }

  function selectChapter(index) {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const {video} of videoPreviews.values()) video.pause();
    videoPreviews.clear();
    chapterButtons.forEach((button, buttonIndex) => {
      button.setAttribute('aria-pressed', String(buttonIndex === index));
    });
    moments = filters[index].moments;
    angleStep = Math.max(.68, 2 * Math.PI / moments.length);
    selectedIndex = position = destination = 0;
    cards = moments.map(createCard);
    stage.replaceChildren(...cards);
    updateSelection();
    paintRing();
    syncRotation();
  }

  viewButtons.forEach(button => {
    button.addEventListener('click', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      shell.dataset.view = button.dataset.view;
      viewButtons.forEach(option => {
        option.setAttribute('aria-pressed', String(option === button));
      });
      position = destination = selectedIndex;
      resizeRing();
      updateSelection();
      syncRotation();
    });
  });

  previous.addEventListener('click', () => moveTo(destination - 1));
  next.addEventListener('click', () => moveTo(destination + 1));
  rotationButton.addEventListener('click', () => {
    rotationEnabled = !rotationEnabled;
    updateRotationButton();
  });
  reducedMotion.addEventListener('change', () => {
    rotationEnabled = !reducedMotion.matches;
    updateRotationButton();
  });
  document.addEventListener('visibilitychange', syncRotation);

  stage.addEventListener('pointerenter', event => {
    stageHovered = event.pointerType === 'mouse';
    syncRotation();
  });
  stage.addEventListener('focusin', event => {
    stageFocused = event.target.matches(':focus-visible');
    syncRotation();
  });
  stage.addEventListener('focusout', event => {
    if (stage.contains(event.relatedTarget)) return;
    stageFocused = false;
    syncRotation();
  });
  stage.addEventListener('keydown', event => {
    if (!isRing() || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    moveTo(destination + (event.key === 'ArrowRight' ? 1 : -1));
    cards[selectedIndex].focus({preventScroll: true});
  });

  stage.addEventListener('pointerdown', event => {
    if (!isRing() || event.button !== 0 || !event.isPrimary) return;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, start: position, moved: false};
    syncRotation();
  });

  stage.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(event.clientY - drag.y)) return;
      cancelAnimationFrame(frame);
      frame = 0;
      drag.start = position;
      drag.moved = true;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('is-dragging');
    }
    position = drag.start - dx / Math.min(235, Math.max(65, stage.clientWidth * .24));
    paintRing();
  });

  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    if (drag.moved) {
      suppressClickUntil = performance.now() + 220;
      stage.classList.remove('is-dragging');
      moveTo(Math.round(position));
    }
    drag = null;
    syncRotation();
  }

  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    stage.addEventListener(event, endDrag);
  }
  stage.addEventListener('pointerleave', () => {
    stageHovered = false;
    if (!drag?.moved) drag = null;
    syncRotation();
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialogVideo.hasAttribute('src')) {
      dialogVideo.pause();
      dialogVideo.removeAttribute('src');
      dialogVideo.load();
    }
    syncRotation();
  });

  function resizeRing() {
    radius = stage.clientWidth * (compactRing.matches ? .83 : .56);
    perspective = Number.parseFloat(getComputedStyle(stage).perspective) || 1700;
    paintRing();
  }

  compactRing.addEventListener('change', () => {
    resizeRing();
    updateSelection(false);
  });
  new ResizeObserver(resizeRing).observe(stage);
  new IntersectionObserver(([entry]) => {
    stageVisible = entry.isIntersecting;
    syncRotation();
  }).observe(stage);
  resizeRing();
  selectChapter(0);
  updateRotationButton();
})();
