// Aguarda o carregamento do Header
const observer = new MutationObserver(() => {
    const header = document.querySelector('.header');

    if (!header) return;

    // Altera o fundo do Header ao rolar a página
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 300);
    });

    // Verifica a posição inicial
    header.classList.toggle('scrolled', window.scrollY > 300);

    // Encerra a observação
    observer.disconnect();
});

// Observa alterações no HTML
observer.observe(document.body, {
    childList: true,
    subtree: true
});