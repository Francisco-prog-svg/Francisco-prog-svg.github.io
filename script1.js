// BOTÃO DE TEMA
const btnTema = document.getElementById("btn-tema");

btnTema.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btnTema.textContent = "Claro";
    } else {
        btnTema.textContent = "Escuro";
    }
});


// VALIDAÇÃO DO FORMULÁRIO
const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const msg = document.getElementById("msg").value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    alert("Mensagem enviada com sucesso!");
    formulario.reset();
});


// PROJETOS DINÂMICOS
const projetos = [
    {
        titulo: "Projeto 01 - Robótica Educacional",
        descricao: "Um blog virtual feito com HTML.",
        link: "#"
    },
    {
        titulo: "Projeto 02 - Cibersegurança",
        descricao: "Um fórum de discussão feito com HTML.",
        link: "#"
    },
    {
        titulo: "Projeto 03 - Portfólio Web",
        descricao: "Site pessoal responsivo com HTML, CSS e JS.",
        link: "#"
    }
];

const container = document.querySelector(".projetos-container");

// Limpa os projetos fixos do HTML
container.innerHTML = "";

projetos.forEach(projeto => {
    const card = document.createElement("article");
    card.classList.add("card-projeto");

    card.innerHTML = `
        <h3>${projeto.titulo}</h3>
        <p>${projeto.descricao}</p>
        <a href="${projeto.link}" target="_blank">Ver no GitHub</a>
    `;

    container.appendChild(card);
});