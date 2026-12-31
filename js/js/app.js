const abas = ["inicio", "projetos", "experiencias", "formacao", "quem-sou", "contato"];

const botaoIdioma = document.getElementById("btn-idioma");
const listaIdiomas = document.getElementById("lista-idiomas");
const menu = document.getElementById("menu");
const hamburguer = document.getElementById("hamburguer");

function trocarIdioma(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const chave = el.dataset.i18n;
        if (textos[lang][chave]) {
            el.textContent = textos[lang][chave];
        }
    });

    document.title = textos[lang].titulo_pagina;

    document.querySelectorAll("[data-curriculo]").forEach(link => {
        link.href = lang === "pt" ? "curriculo.pdf" : "curriculo-" + lang + ".pdf";
    });
    document.documentElement.lang = lang;
    botaoIdioma.textContent = lang.toUpperCase() + " ▾";

    listaIdiomas.querySelectorAll("li").forEach(item => {
        item.classList.toggle("selecionado", item.dataset.lang === lang);
    });
}

function mostrarAba() {
    const hash = location.hash.replace("#", "");
    const atual = abas.includes(hash) ? hash : "inicio";

    document.querySelectorAll(".aba").forEach(secao => {
        secao.classList.toggle("ativa", secao.id === "aba-" + atual);
    });

    document.querySelectorAll(".menu a").forEach(link => {
        link.classList.toggle("ativo", link.dataset.aba === atual);
    });

    menu.classList.remove("aberto");
    window.scrollTo(0, 0);
}

function criarFiltro(idBotoes, idLista) {
    const botoes = document.querySelectorAll("#" + idBotoes + " button");
    const itens = document.querySelectorAll("#" + idLista + " [data-categoria]");

    botoes.forEach(botao => {
        botao.addEventListener("click", () => {
            botoes.forEach(b => b.classList.remove("ativo"));
            botao.classList.add("ativo");

            const filtro = botao.dataset.filtro;
            itens.forEach(item => {
                item.hidden = filtro !== "todos" && !item.dataset.categoria.split(" ").includes(filtro);
            });
        });
    });

    const ativo = document.querySelector("#" + idBotoes + " .ativo");
    if (ativo) ativo.click();
}

botaoIdioma.addEventListener("click", evento => {
    evento.stopPropagation();
    listaIdiomas.hidden = !listaIdiomas.hidden;
});

listaIdiomas.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => {
        trocarIdioma(item.dataset.lang);
        listaIdiomas.hidden = true;
    });
});

document.addEventListener("click", () => {
    listaIdiomas.hidden = true;
});

hamburguer.addEventListener("click", () => {
    menu.classList.toggle("aberto");
});

window.addEventListener("hashchange", mostrarAba);

criarFiltro("filtros-projetos", "lista-projetos");
criarFiltro("filtros-certificados", "lista-certificados");
trocarIdioma("pt");
mostrarAba();
