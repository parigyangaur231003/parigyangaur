(() => {
  const scene = document.querySelector('.footer-scene');
  if (!scene) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const updatePortraitPlayback = initBinaryPortrait(scene.querySelector('.footer-stage'), reducedMotion);
  let visible = false;

  function updatePlayback(){
    const canPlay = !reducedMotion.matches && !document.hidden;
    scene.classList.toggle('is-playing', visible && canPlay);
    updatePortraitPlayback?.(canPlay);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(scene);

  updatePlayback();
  reducedMotion.addEventListener('change', updatePlayback);
  document.addEventListener('visibilitychange', updatePlayback);

  function initBinaryPortrait(stage, reducedMotion){
    const image = stage.querySelector('img.footer-portrait');
    const canvas = stage.querySelector('.footer-binary-portrait');
    const display = canvas.getContext('2d');
    const portrait = document.createElement('canvas');
    const context = portrait.getContext('2d');
    const sample = document.createElement('canvas');
    const sampleContext = sample.getContext('2d', { willReadFrequently: true });
    if (!display || !context || !sampleContext) return;

    const lightScheme = matchMedia('(prefers-color-scheme: light)');
    const assemblyDuration = 1600;
    const scatterDuration = 900;
    let tiles = [];
    let playing = false;
    let inView = false;
    let elapsed = 0;
    let target = 0;
    let frame = 0;
    let lastTime = null;

    function paintPortrait(){
      display.globalAlpha = 1;
      display.clearRect(0, 0, canvas.width, canvas.height);
      if (reducedMotion.matches || elapsed === assemblyDuration){
        display.drawImage(portrait, 0, 0);
        return;
      }

      for (const tile of tiles){
        const progress = Math.max(0, Math.min(1, (elapsed - tile.delay) / tile.duration));
        const remaining = (1 - progress) ** 2;
        const bend = Math.sin(Math.PI * progress) * 0.22;
        const x = tile.x + tile.driftX * remaining - tile.driftY * bend;
        const y = tile.y + tile.driftY * remaining + tile.driftX * bend;
        display.globalAlpha = 0.28 + 0.72 * progress;
        display.drawImage(portrait, tile.x, tile.y, tile.width, tile.height, x, y, tile.width, tile.height);
      }
    }

    function tick(time){
      frame = 0;
      if (lastTime !== null){
        const delta = time - lastTime;
        elapsed = target > elapsed
          ? Math.min(target, elapsed + delta)
          : Math.max(target, elapsed - delta * assemblyDuration / scatterDuration);
      }
      lastTime = time;
      paintPortrait();
      syncAnimation();
    }

    function syncAnimation(){
      if (playing && inView && elapsed !== target && tiles.length){
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        lastTime = null;
        if (playing && !inView && elapsed !== 0){
          elapsed = 0;
          paintPortrait();
        }
      }
    }

    function drawPortrait(){
      const { clientWidth: width, clientHeight: height, naturalWidth, naturalHeight } = image;
      if (!width || !height || !naturalWidth || !naturalHeight) return;

      // Frame the head and shoulders so the eyes, glasses, and smile get more cells.
      const cropWidth = naturalWidth * 0.88;
      const cropHeight = naturalHeight * 0.75;
      const cropLeft = (naturalWidth - cropWidth) * 0.35;
      const scale = Math.min(width / cropWidth, height / cropHeight);
      const photoWidth = cropWidth * scale;
      const photoHeight = cropHeight * scale;
      const left = (width - photoWidth) / 2;
      const top = height - photoHeight;
      const fontSize = Math.max(4.6, Math.min(7, photoWidth / 79));
      const columns = Math.ceil(photoWidth / (fontSize * 0.66));
      const rows = Math.ceil(photoHeight / (fontSize * 0.82));
      const cellWidth = photoWidth / columns;
      const cellHeight = photoHeight / rows;

      sample.width = columns;
      sample.height = rows;
      sampleContext.imageSmoothingQuality = 'high';
      sampleContext.drawImage(image, cropLeft, 0, cropWidth, cropHeight, 0, 0, columns, rows);
      const pixels = sampleContext.getImageData(0, 0, columns, rows).data;

      const density = Math.max(2, Math.min(window.devicePixelRatio, 3));
      canvas.width = portrait.width = Math.round(width * density);
      canvas.height = portrait.height = Math.round(height * density);
      const scaleX = portrait.width / width;
      const scaleY = portrait.height / height;
      context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
      context.font = `700 ${fontSize}px ui-monospace, SFMono-Regular, Consolas, monospace`;
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.lineJoin = 'round';
      context.lineWidth = fontSize * 0.065;

      const light = lightScheme.matches && document.documentElement.dataset.theme !== 'dark';
      const boost = light ? 0.57 : 1;
      const lift = light ? 16 : 35;
      // Move small groups from the finished canvas so every frame reuses the drawn digits.
      const tileColumns = 3;
      const tileRows = 4;
      const tilesAcross = Math.ceil(columns / tileColumns);
      const occupied = new Set();
      for (let row = 0; row < rows; row++){
        for (let column = 0; column < columns; column++){
          const index = 4 * (row * columns + column);
          const opacity = pixels[index + 3] / 255;
          if (opacity < 0.16) continue;

          const red = lift + boost * pixels[index];
          const green = lift + boost * pixels[index + 1];
          const blue = lift + boost * pixels[index + 2];
          const variation = Math.imul(column + 1, 73856093) ^ Math.imul(row + 1, 19349663);
          const digit = Math.imul(variation ^ (variation >>> 13), 0x5bd1e995) >>> 31 ? '1' : '0';

          const color = `rgb(${red}, ${green}, ${blue})`;
          const x = left + (column + 0.5) * cellWidth;
          const y = top + (row + 0.5) * cellHeight;
          context.fillStyle = color;
          context.globalAlpha = opacity;
          context.fillText(digit, x, y);
          // Give the narrower 1 more weight so the digit pattern doesn't hide photo detail.
          if (digit === '1'){
            context.strokeStyle = color;
            context.strokeText(digit, x, y);
          }
          occupied.add(Math.floor(row / tileRows) * tilesAcross + Math.floor(column / tileColumns));
        }
      }

      tiles = Array.from(occupied, (index) => {
        const column = (index % tilesAcross) * tileColumns;
        const row = Math.floor(index / tilesAcross) * tileRows;
        const x = Math.round((left + column * cellWidth) * scaleX);
        const y = Math.round((top + row * cellHeight) * scaleY);
        const right = Math.round((left + Math.min(columns, column + tileColumns) * cellWidth) * scaleX);
        const bottom = Math.round((top + Math.min(rows, row + tileRows) * cellHeight) * scaleY);
        const angle = ((Math.imul(index + 1, 2654435761) >>> 0) / 2 ** 32) * Math.PI * 2;
        const distance = photoWidth * (0.24 + 0.38 * ((Math.imul(index + 1, 2246822519) >>> 0) / 2 ** 32));
        return {
          x, y, width: right - x, height: bottom - y,
          driftX: Math.cos(angle) * distance * scaleX,
          driftY: Math.sin(angle) * distance * scaleY,
          delay: ((index * 137) % 433),
          duration: 880 + ((index * 241) % 240)
        };
      });

      paintPortrait();
      canvas.hidden = false;
      stage.classList.add('has-binary-portrait');
      syncAnimation();
    }

    image.addEventListener('load', drawPortrait);
    new ResizeObserver(drawPortrait).observe(image);
    lightScheme.addEventListener('change', drawPortrait);
    reducedMotion.addEventListener('change', () => {
      if (!canvas.hidden) paintPortrait();
    });
    new IntersectionObserver(([entry]) => {
      const availableHeight = Math.min(entry.rootBounds?.height ?? window.innerHeight, entry.boundingClientRect.height);
      const coverage = availableHeight > 0 ? entry.intersectionRect.height / availableHeight : 0;
      inView = coverage > 0;
      // Start dispersing while the portrait is still visible. Use separate thresholds
      // so small scroll movements do not repeatedly change the animation direction.
      if (coverage >= 0.82) target = assemblyDuration;
      else if (coverage <= 0.72) target = 0;
      syncAnimation();
    }, { threshold: Array.from({ length: 21 }, (_, index) => index / 20) }).observe(stage);

    return (canPlay) => {
      playing = canPlay;
      syncAnimation();
    };
  }
})();
