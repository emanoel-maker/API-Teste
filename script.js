// Destaca no menu a seção que está sendo visualizada.

const secoes = document.querySelectorAll("main section[id]");
const linksMenu = document.querySelectorAll(".topo nav a");

function atualizarMenu() {
    let secaoAtual = "";

    secoes.forEach((secao) => {
        const posicao = secao.getBoundingClientRect();

        if (posicao.top <= 150 && posicao.bottom >= 150) {
            secaoAtual = secao.id;
        }
    });

    linksMenu.forEach((link) => {
        link.classList.remove("ativo");

        if (link.getAttribute("href") === `#${secaoAtual}`) {
            link.classList.add("ativo");
        }
    });
}

window.addEventListener("scroll", atualizarMenu);
atualizarMenu();
