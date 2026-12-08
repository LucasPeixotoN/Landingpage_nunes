
// Aguarda o carregamento do Header
const observer = new MutationObserver(() => {
    const header = document.querySelector('.header');

    if (!header) return;

    // Altera o fundo ao rolar a página
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 400);
    });

    // Verifica a posição inicial
    header.classList.toggle('scrolled', window.scrollY > 400);

    // Fecha o menu mobile ao selecionar uma opção
    const menuMobile = header.querySelector('.nav-mobile');

    if (menuMobile) {
        menuMobile.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuMobile.removeAttribute('open');
            });
        });
    }

    // Encerra a observação
    observer.disconnect();
});

// Observa alterações no HTML
observer.observe(document.body, {
    childList: true,
    subtree: true
});
