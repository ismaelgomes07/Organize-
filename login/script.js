function mostrarSenha() {

    let senha = document.getElementById("senha1");
    let olho = document.getElementById("olho");

    if (senha.type === "password") {
        senha.type = "text";
        olho.src = "olho.png";
    } else {
        senha.type = "password";
        olho.src = "olho (1).png";
    }
}

const inputs = document.querySelectorAll("input");
const botao = document.querySelector("button");

inputs.forEach((input, indice) => {
    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            event.preventDefault();

            if (indice < inputs.length - 1) {
                inputs[indice + 1].focus();

            } else {
                botao.focus();
            }
        }
    });
});

botao.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {

        event.preventDefault();

        botao.click();
    }
});

window.onload = function () {

    const emailSalvo = localStorage.getItem("email");

    if (emailSalvo) {
        document.getElementById("email").value = emailSalvo;
    }

    if (senha == senha_salva) {
        window.location.href = "file:///C:/Users/teste/OneDrive/Desktop/site%20original/inicio/inicio.html";
    }

}

function entrar() {

    const senha = document.getElementById("senha1").value.trim();
    const senha_salva = localStorage.getItem("senha");

    if (senha !== senha_salva) {
        mensagem.innerText = "ERRO! A senha não confere.";
        mensagem.style.color = "red";
    } else {
        setTimeout(() => {
            window.location.href = "file:///C:/Users/teste/OneDrive/Desktop/site%20original/inicio/inicio.html";
        }, 1500);
    }

}