function iniciarCarrosselGaleria() {
  const carousel = document.getElementById('galeryCarousel');
  const track = document.getElementById('galeryTrack');

  if (!carousel || !track) return;

  let autoX = 0;       // Movimento automático contínuo
  let dragOffset = 0;  // Deslocamento extra feito pelo dedo/mouse
  let isDragging = false;
  let startX = 0;
  let baseDragOffset = 0;
  const speed = 0.45;  // Bem devagar e constante

  const getHalfWidth = () => {
    const gap = window.innerWidth >= 768 ? 20 : 14;
    return (track.scrollWidth + gap) / 2;
  };

  // Mantém o loop infinito sem buracos para nenhum dos lados
  const wrapValue = (value, halfWidth) => {
    if (halfWidth <= 0) return value;
    let res = value % halfWidth;
    if (res > 0) res -= halfWidth;
    return res;
  };

  function render() {
    const halfWidth = getHalfWidth();
    autoX -= speed;

    const totalX = wrapValue(autoX + dragOffset, halfWidth);
    track.style.transform = `translate3d(${totalX}px, 0, 0)`;

    requestAnimationFrame(render);
  }

  // --- Celular (Touch) ---
  carousel.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX;
    baseDragOffset = dragOffset;
  }, { passive: true });

  carousel.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - startX;
    dragOffset = baseDragOffset + deltaX;
  }, { passive: true });

  carousel.addEventListener('touchend', () => {
    isDragging = false;
  });

  carousel.addEventListener('touchcancel', () => {
    isDragging = false;
  });

  // --- Computador (Mouse) ---
  carousel.addEventListener('mousedown', (e) => {
    isDragging = true;
    carousel.classList.add('is-dragging');
    startX = e.clientX;
    baseDragOffset = dragOffset;
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX;
    dragOffset = baseDragOffset + deltaX;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    carousel.classList.remove('is-dragging');
  });

  requestAnimationFrame(render);
}