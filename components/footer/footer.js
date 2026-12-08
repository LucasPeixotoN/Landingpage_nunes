// Atualiza o ano do copyright automaticamente
function atualizarAnoFooter() {
    const elAno = document.getElementById("anoFooter");
    if (elAno) {
        elAno.textContent = new Date().getFullYear();
    }
}

if (document.getElementById("anoFooter")) {
    atualizarAnoFooter();
} else {
    const obs = new MutationObserver(() => {
        if (document.getElementById("anoFooter")) {
            obs.disconnect();
            atualizarAnoFooter();
        }
    });
    obs.observe(document.body, { childList: true, subtree: true });
}