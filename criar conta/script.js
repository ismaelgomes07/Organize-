//funcoes prontas

const inputs = document.querySelectorAll("input");
const botao = document.querySelector("button");
const mensagem = document.getElementById("mensagem");

inputs.forEach((input, indice) => {
    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            event.preventDefault();

            if (indice < inputs.length - 1) {
                inputs[indice + 1].focus();
            } else {
                botao.click();
            }
        }
    });
});

function mostrarSenha() {
    let senha = document.getElementById("senha");
    let olho = document.getElementById("olhoSenha");

    if (senha.type === "password") {
        senha.type = "text";
        olho.src = "olho.png";
    } else {
        senha.type = "password";
        olho.src = "olho (1).png";
    }
}

function mostrarConfirmarSenha() {
    let senha = document.getElementById("verificar_senha");
    let olho = document.getElementById("olhoConfirmar");

    if (senha.type === "password") {
        senha.type = "text";
        olho.src = "olho.png";
    } else {
        senha.type = "password";
        olho.src = "olho (1).png";
    }
}

//verificação e salvamento de dados

function verificar() {
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value.trim();
    const verificar_senha = document.getElementById("verificar_senha").value.trim();

    localStorage.setItem("nomeUsuario", nome);
    localStorage.setItem("email", email);

    if (senha === "" || verificar_senha === "") {
        mensagem.innerText = "ERRO! Preencha todos os campos.";
        mensagem.style.color = "red";
    } else if (senha !== verificar_senha) {
        mensagem.innerText = "ERRO! As senhas não conferem.";
        mensagem.style.color = "red";
    } else {
        localStorage.setItem("senha", senha);
        mensagem.innerText = "Senha salva com sucesso!";
        mensagem.style.color = "green";

        setTimeout(() => {
            window.location.href = "file:///C:/Users/teste/OneDrive/Desktop/site%20original/login/login.html";
        }, 1500);
    }

    document.getElementById("senha").value = "";
    document.getElementById("verificar_senha").value = "";
}