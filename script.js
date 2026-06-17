const btnInicio = document.getElementById("btnInicio");
const btnSobre = document.getElementById("btnSobre");
const painel = document.getElementById("painelSobre");

// Clicar em Sobre
btnSobre.addEventListener("click", function(event) {

    event.preventDefault();

    painel.classList.add("ativo");

    btnInicio.classList.remove("ativo");
    btnSobre.classList.add("ativo");
});

// Clicar em Início
