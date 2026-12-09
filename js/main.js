// Load header, hero, about, whatsapp, and footer components
fetch("components/header/header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    });
    fetch("components/hero/hero.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("hero").innerHTML = data;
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
        document.getElementById("whatsapp").innerHTML = data;
    });
    fetch("components/footer/footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });