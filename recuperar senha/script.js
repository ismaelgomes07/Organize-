function mostrarSenha(id, imagem) {

    let campo = document.getElementById(id);

    if (campo.type === "password") {
        campo.type = "text";
        imagem.src = "olho_aberto.png";
    } else {
        campo.type = "password";
        imagem.src = "olho_fechado.png";
    }

}

const inputs = document.querySelectorAll("input");
inputs.forEach((input, indice) => {

    input.addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            event.preventDefault();
            if (indice < inputs.length - 1) {
                inputs[indice + 1].focus();
            } else {
                document.querySelector(".login").focus();
            }
        }
    });
});

function verificar() {
    const senha_verificada_1 = document.getElementById("senha1").value.trim();
    const senha_verificada_2 = document.getElementById("senha2").value.trim();

    if (senha_verificada_1 === "" || senha_verificada_2 === "") {
        mensagem.innerText = "ERRO! Preencha todos os campos.";
        mensagem.style.color = "red";
    } else if (senha_verificada_1 !== senha_verificada_2) {
        mensagem.innerText = "ERRO! As senhas não conferem.";
        mensagem.style.color = "red";
    } else {
        const nova_senha = senha_verificada_2
        localStorage.setItem("senha", nova_senha);
        mensagem.innerText = "Senha salva com sucesso!";
        mensagem.style.color = "green";

        setTimeout(() => {
            window.location.href = "file:///C:/Users/teste/OneDrive/Desktop/site%20original/login/login.html";
        }, 950);
    }

    document.getElementById("senha1").value = "";
    document.getElementById("senha2").value = "";
}
