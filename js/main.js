// Load header, hero, about, whatsapp, and footer components
fetch("components/header/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    });
    fetch("components/hero/hero.html")
    .then(response => response.text())
    .then(data => {
        const container = document.getElementById("hero");
        if (!container) return;

        container.innerHTML = data;

        const btnAgendarHero = container.querySelector(".hero-btn-primary");
        if (btnAgendarHero) {
            btnAgendarHero.addEventListener("click", () => {
                if (typeof window.gtag === "function") {
                    window.gtag("event", "clique_agendar_horario", {
                        event_category: "agendamento",
                        event_label: "hero_principal",
                        transport_type: "beacon"
                    });
                }
            });
        }
    });
    fetch("components/about/about.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("about").innerHTML = data;
    });
    fetch("components/servicos/servicos.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("servicos").innerHTML = data;
    });
    fetch("components/depoiments/depoiments.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("depoiments").innerHTML = data;
    });
    fetch("components/galery/galery.html")
  .then((res) => res.text())
  .then((html) => {
    const container = document.getElementById("galery"); // verifique o ID no seu index.html
    if (container) {
      container.innerHTML = html;
      iniciarCarrosselGaleria();
    }
  });
   fetch("components/whatsapp/whatsapp.html")
    .then(response => response.text())
    .then(data => {
        const container = document.getElementById("whatsapp");
        if (!container) return;

        container.innerHTML = data;

        const btnWhatsApp = container.querySelector("a, button");
        if (btnWhatsApp) {
            btnWhatsApp.addEventListener("click", () => {
                if (typeof window.gtag === "function") {
                    window.gtag("event", "clique_whatsapp", {
                        event_category: "contato",
                        event_label: "botao_whatsapp",
                        transport_type: "beacon"
                    });
                }
            });
        }
    });
    fetch("components/footer/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });