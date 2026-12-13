/* ==========================================================================
   BANCO DE DEPOIMENTOS (Edite ou adicione novos clientes aqui)
   ========================================================================== */
const LISTA_DEPOIMENTOS = [
    {
    nome: "Vincius Rosa",
    comentario: "Depois de uma experiência ruim em outro lugar, tive a sorte de encontrar essa barbearia e ser atendido pela Isabela. Ela foi muito atenciosa, extremamente profissional e fez o corte com muito capricho, dedicação e atenção aos detalhes. Dá para perceber que é uma pessoa muito detalhista e que realmente se preocupa em entregar um excelente resultado. Meu cabelo ficou exatamente como eu queria, com um acabamento impecável. Recomendo de olhos fechados!",
    nota: 5,
    data: "Setembro de 2025"
    },
    {
        nome: "Kaio Cristhyan",
        comentario: "Barbeiro experiente e muito atencioso, fácil localização, com estacionamento ao lado. Recomendo!",
        nota: 5,
        data: "Junho de 2024"
    },
    {
        nome: "Advair Albertini",
        comentario: "O atendimento é muito extrovertido 😃 e sempre fui atendido no horário combinado. 👏👏👏 E como em todo ano estão recebendo Brinquedos e Alimentos para distribuir dia 17/12/23 para famílias do Bairro Jacutinga",
        nota: 5,
        data: "Dezembro de 2023"
    },
    {
        nome: "Marcia galvao",
        comentario: "Um excelente atendimento. O atendimento do Léo e ótimo.",
        nota: 5,
        data: "Agosto de 2024"
    },
    {
        nome: "Paulo Cortez",
        comentario: "Atendimento excelente, profissionais capacitados e experientes. Local bem organizado e higienizado. Sem sombra de dúvidas indico.",
        nota: 5,
        data: "Março de 2025"
    },
    {
        nome: "Anderson Nascimento",
        comentario: "Excelentes profissionais e grandes amigos. Trabalho de excelência e muita resenha 😄",
        nota: 5,
        data: "Novembro de 2024"
    },
    {
        nome: "Jefferson (Guelere)",
        comentario: "Excelente atendimento, rápido e ótimo ambiente. Corte profissional e de ótima qualidade, pessoas educadas e humildes.",
        nota: 5,
        data: "Maio de 2025"
    },
    {
        nome: "Edward Jesus Benbow Veas",
        comentario: "Salão muito bom, profissional de primeira linha, ótimo atendimento, super recomedo!",
        nota: 5,
        data: "Fevereiro de 2024"
    },
    {
        nome: "Cristino A Barbosa",
        comentario: "Ótimos profissionais e preço justo ali é satisfação",
        nota: 5,
        data: "Julho de 2024"
    },
    {
        nome: "Marcelo Asato",
        comentario: "Leonardo é viadinho só o pai dele que é macho mesmo...amo eles!",
        nota: 5,
        data: "Janeiro de 2025"
    }
];

const TEMPO_AUTOPLAY = 5000; // Tempo de troca automática (5 segundos)

/* ==========================================================================
   LÓGICA DO CARROSSEL
   ========================================================================== */
function iniciarDepoimentos() {
    const track = document.getElementById("depoimentosTrack");
    if (!track || track.dataset.ativo) return;
    track.dataset.ativo = "true";

    const viewport = document.getElementById("carrosselViewport");
    const dotsContainer = document.getElementById("depoimentosIndicadores");
    const btnAnterior = document.getElementById("btnAnterior");
    const btnProximo = document.getElementById("btnProximo");
    const elMedia = document.getElementById("mediaAvaliacoes");
    const elTotal = document.getElementById("totalAvaliacoes");

    let indiceAtual = 0;
    let timerAutoplay = null;
    let toqueInicialX = 0;

    // Previne injeção de código HTML nos textos
    const escapar = (str) => String(str).replace(/[&<>"']/g, m => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[m]));

    // Calcula quantos cards cabem na tela atual (1 no celular, 2 no tablet, 3 no PC)
    const getCardsVisiveis = () => {
        if (window.innerWidth >= 1024) return 3;
        if (window.innerWidth >= 768) return 2;
        return 1;
    };

    // Renderiza os cards e atualiza a média geral
    function renderizar() {
        const validos = LISTA_DEPOIMENTOS.filter(d => d.nota >= 1 && d.nota <= 5);
        if (!validos.length) return;

        // Atualiza resumo de notas
        const somaNotas = validos.reduce((acc, item) => acc + item.nota, 0);
        elMedia.textContent = (somaNotas / validos.length).toFixed(1);
        elTotal.textContent = `${validos.length} avaliações verificadas`;

        // Cria o HTML dos cards 
        track.innerHTML = validos.map(item => `
            <article class="depoimento-card">
                <div>
                    <div class="card-topo">
                        <span class="card-estrelas" aria-label="${item.nota} de 5 estrelas">
                            ${"★".repeat(item.nota)}${"☆".repeat(5 - item.nota)}
                        </span>
                    </div>
                    <div class="card-corpo">
                        <p>"${escapar(item.comentario)}"</p>
                    </div>
                </div>
                <footer class="card-rodape">
                    <div class="card-avatar">${escapar(item.nome).charAt(0).toUpperCase()}</div>
                    <div class="card-autor">
                        <strong>${escapar(item.nome)}</strong>
                        <span>${escapar(item.data)}</span>
                    </div>
                </footer>
            </article>
        `).join("");

        criarIndicadores();
        atualizarPosicao();
    }

    // Cria as bolinhas inferiores baseadas no número de páginas possíveis
    function criarIndicadores() {
        const totalPaginas = Math.max(1, LISTA_DEPOIMENTOS.length - getCardsVisiveis() + 1);
        dotsContainer.innerHTML = "";

        for (let i = 0; i < totalPaginas; i++) {
            const dot = document.createElement("button");
            dot.className = "carrossel-dot";
            dot.setAttribute("aria-label", `Ir para depoimento ${i + 1}`);
            dot.addEventListener("click", () => irPara(i));
            dotsContainer.appendChild(dot);
        }
    }

    // Move o carrossel para o índice desejado
    function atualizarPosicao() {
        const cards = track.children;
        if (!cards.length) return;

        const maxIndice = Math.max(0, cards.length - getCardsVisiveis());
        if (indiceAtual > maxIndice) indiceAtual = 0;
        if (indiceAtual < 0) indiceAtual = maxIndice;

        // Calcula o deslocamento exato somando a largura do card + o gap de 20px
        const larguraCard = cards[0].getBoundingClientRect().width;
        const gap = 20;
        const deslocamento = indiceAtual * (larguraCard + gap);

        track.style.transform = `translateX(-${deslocamento}px)`;

        // Atualiza bolinhas ativas
        Array.from(dotsContainer.children).forEach((dot, idx) => {
            dot.classList.toggle("ativo", idx === indiceAtual);
        });
    }

    function irPara(novoIndice) {
        indiceAtual = novoIndice;
        atualizarPosicao();
        reiniciarAutoplay();
    }

    // Controle automático
    function iniciarAutoplay() {
        clearInterval(timerAutoplay);
        timerAutoplay = setInterval(() => irPara(indiceAtual + 1), TEMPO_AUTOPLAY);
    }

    function reiniciarAutoplay() {
        clearInterval(timerAutoplay);
        iniciarAutoplay();
    }

    // Eventos de clique nas setas
    btnAnterior.addEventListener("click", () => irPara(indiceAtual - 1));
    btnProximo.addEventListener("click", () => irPara(indiceAtual + 1));

    // Eventos de toque (Swipe no celular)
    viewport.addEventListener("touchstart", e => {
        toqueInicialX = e.changedTouches[0].clientX;
        clearInterval(timerAutoplay);
    }, { passive: true });

    viewport.addEventListener("touchend", e => {
        const distancia = toqueInicialX - e.changedTouches[0].clientX;
        if (Math.abs(distancia) > 45) {
            irPara(distancia > 0 ? indiceAtual + 1 : indiceAtual - 1);
        } else {
            iniciarAutoplay();
        }
    }, { passive: true });

    // Pausa ao passar o mouse no PC
    viewport.addEventListener("mouseenter", () => clearInterval(timerAutoplay));
    viewport.addEventListener("mouseleave", iniciarAutoplay);

    // Recalcula layout ao redimensionar a tela
    window.addEventListener("resize", () => {
        criarIndicadores();
        atualizarPosicao();
    });

    renderizar();
    iniciarAutoplay();
}

// Garante inicialização mesmo se o HTML for carregado dinamicamente (fetch/include)
if (document.getElementById("depoimentosTrack")) {
    iniciarDepoimentos();
} else {
    const obs = new MutationObserver(() => {
        if (document.getElementById("depoimentosTrack")) {
            obs.disconnect();
            iniciarDepoimentos();
        }
    });
    obs.observe(document.body, { childList: true, subtree: true });
}