function iniciarCarrosselGaleria() {
  const carousel = document.getElementById('galeryCarousel');
  const track = document.getElementById('galeryTrack');
  if (!carousel || !track) return;

  const speed = 0.45; // Velocidade automática bem suave (px por frame)
  let exactScroll = carousel.scrollLeft || 0;
  let isPointerDown = false;
  let isMouseDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  let resumeTimer = null;

  function getBlockWidth() {
    const items = track.querySelectorAll('.galery-item');
    if (items.length < 2) return track.scrollWidth / 2;

    const halfCount = Math.floor(items.length / 2);
    const firstItem = items[0];
    const halfItem = items[halfCount];

    // Distância exata entre o início do Bloco 1 e o início do Bloco 2 (inclui gaps)
    const width = halfItem.offsetLeft - firstItem.offsetLeft;
    return width > 0 ? width : track.scrollWidth / 2;
  }

  function wrapScrollPosition() {
    const blockWidth = getBlockWidth();
    if (blockWidth <= 0) return;

    if (exactScroll >= blockWidth) {
      exactScroll -= blockWidth;
      carousel.scrollLeft = exactScroll;
    } else if (exactScroll < 0) {
      exactScroll += blockWidth;
      carousel.scrollLeft = exactScroll;
    }
  }

  function pauseAuto(delayMs = 900) {
    isPointerDown = true;
    clearTimeout(resumeTimer);
    if (delayMs > 0) {
      resumeTimer = setTimeout(() => {
        if (!isMouseDragging) {
          exactScroll = carousel.scrollLeft;
          isPointerDown = false;
        }
      }, delayMs);
    }
  }

  function resumeAutoSoon(delayMs = 400) {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      if (!isMouseDragging) {
        exactScroll = carousel.scrollLeft;
        isPointerDown = false;
      }
    }, delayMs);
  }

  // Rolagem nativa / inércia / dedo no celular
  carousel.addEventListener('touchstart', () => {
    pauseAuto(0);
  }, { passive: true });

  carousel.addEventListener('touchmove', () => {
    isPointerDown = true;
  }, { passive: true });

  carousel.addEventListener('touchend', () => {
    resumeAutoSoon(500);
  });

  carousel.addEventListener('touchcancel', () => {
    resumeAutoSoon(500);
  });

  // Mantém o loop infinito enquanto o usuário rola/arrasta manualmente
  carousel.addEventListener('scroll', () => {
    if (isPointerDown || isMouseDragging) {
      exactScroll = carousel.scrollLeft;
      wrapScrollPosition();
    }
  }, { passive: true });

  // Arraste com cursor (mouse) no desktop
  carousel.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isMouseDragging = true;
    isPointerDown = true;
    clearTimeout(resumeTimer);
    carousel.classList.add('is-dragging');
    dragStartX = e.clientX;
    dragStartScroll = carousel.scrollLeft;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isMouseDragging) return;
    const dx = e.clientX - dragStartX;
    exactScroll = dragStartScroll - dx;
    wrapScrollPosition();
    carousel.scrollLeft = exactScroll;
  });

  window.addEventListener('mouseup', () => {
    if (!isMouseDragging) return;
    isMouseDragging = false;
    carousel.classList.remove('is-dragging');
    resumeAutoSoon(350);
  });

  // Garante sincronia após imagens carregarem
  track.querySelectorAll('img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', () => {
        exactScroll = carousel.scrollLeft;
        wrapScrollPosition();
      }, { once: true });
    }
  });

  function tick() {
    if (!isPointerDown && !isMouseDragging) {
      const blockWidth = getBlockWidth();
      if (blockWidth > 0) {
        exactScroll += speed;
        if (exactScroll >= blockWidth) {
          exactScroll -= blockWidth;
        }
        carousel.scrollLeft = exactScroll;
      }
    }
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}