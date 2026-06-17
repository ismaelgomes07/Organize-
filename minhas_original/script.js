document.querySelectorAll('.check-tarefa').forEach(check => {

    check.addEventListener('change', function() {

        const tarefa = this.closest('.tarefa');
        const texto = this.nextElementSibling;
        const card = this.closest('.card');

        if(this.checked){

            texto.classList.add('riscado');

            setTimeout(() => {

                // pega o título da tarefa
                const titulo = texto.querySelector('h3').textContent;

                // remove da lista atual
                tarefa.remove();

                // encontra o card de concluídas
                const cardConcluidas =
                    document.querySelector('.titulo.verde')
                    .closest('.card');

                // cria a tarefa concluída
                const novaTarefa = document.createElement('div');

                novaTarefa.className = 'tarefa concluida';

                novaTarefa.innerHTML = `
                    <div>
                        <h3>${titulo}</h3>
                    </div>
                `;

                // adiciona no topo
                const primeiraConcluida =
                    cardConcluidas.querySelector('.tarefa.concluida');

                if (primeiraConcluida) {
                    cardConcluidas.insertBefore(
                        novaTarefa,
                        primeiraConcluida
                    );
                } else {
                    cardConcluidas.appendChild(novaTarefa);
                }

                // mantém apenas 5 tarefas concluídas
                const concluidas =
                    cardConcluidas.querySelectorAll('.tarefa.concluida');

                if (concluidas.length > 5) {
                    concluidas[concluidas.length - 1].remove();
                }

                // mostra "0 Atividades" se o card ficar vazio
                const tarefasRestantes =
                    card.querySelectorAll('.tarefa').length;

                if(tarefasRestantes === 0){

                    const aviso = card.querySelector('.sem-tarefas');

                    if(aviso){
                        aviso.style.display = 'flex';
                    }
                }

            }, 800);

        }

    });

});

const notificationBtn = document.getElementById("notificationBtn");
const notificationPanel = document.getElementById("notificationPanel");

notificationBtn.addEventListener("click", () => {
    notificationPanel.classList.toggle("active");
});

document.addEventListener("click", (e) => {

    if(
        !notificationBtn.contains(e.target) &&
        !notificationPanel.contains(e.target)
    ){
        notificationPanel.classList.remove("active");
    }

});
const closeNotifications =
document.getElementById("closeNotifications");

closeNotifications.addEventListener("click", () => {

    notificationPanel.classList.remove("active");

});

const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const closeProfile = document.getElementById("closeProfile");

profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("active");
});

closeProfile.addEventListener("click", () => {
    profileMenu.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if(
        !profileBtn.contains(e.target) &&
        !profileMenu.contains(e.target)
    ){
        profileMenu.classList.remove("active");
    }

});

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

const menuName = document.getElementById("menuName");
const menuEmail = document.getElementById("menuEmail");

const saveProfile = document.getElementById("saveProfile");

// Carregar dados salvos
if(localStorage.getItem("userName")){
    profileName.value = localStorage.getItem("userName");
    menuName.textContent = localStorage.getItem("userName");
}

if(localStorage.getItem("userEmail")){
    profileEmail.value = localStorage.getItem("userEmail");
    menuEmail.textContent = localStorage.getItem("userEmail");
}

// Salvar alteraçõ,es
saveProfile.addEventListener("click", () => {

    const nome = profileName.value.trim();
    const email = profileEmail.value.trim();

    if(nome === "" || email === ""){
        alert("Preencha todos os campos.");
        return;
    }

    localStorage.setItem("userName", nome);
    localStorage.setItem("userEmail", email);

    menuName.textContent = nome;
    menuEmail.textContent = email;

    alert("Perfil atualizado com sucesso!");

    profileModal.classList.remove("active");
});

const openProfileModal = document.getElementById("openProfileModal");
const profileModal = document.getElementById("profileModal");
const closeProfileModal = document.getElementById("closeProfileModal");

openProfileModal.addEventListener("click", (e) => {
    e.preventDefault();

    profileMenu.classList.remove("active");
    profileModal.classList.add("active");
});

closeProfileModal.addEventListener("click", () => {
    profileModal.classList.remove("active");
});

profileModal.addEventListener("click", (e) => {
    if(e.target === profileModal){
        profileModal.classList.remove("active");
    }
});

// Carrega dados salvos
if(localStorage.getItem("userName")){
    menuName.textContent = localStorage.getItem("userName");
    profileName.value = localStorage.getItem("userName");
}

if(localStorage.getItem("userEmail")){
    menuEmail.textContent = localStorage.getItem("userEmail");
    profileEmail.value = localStorage.getItem("userEmail");
}

saveProfile.addEventListener("click", () => {

    const nome = profileName.value;
    const email = profileEmail.value;

    localStorage.setItem("userName", nome);
    localStorage.setItem("userEmail", email);

    menuName.textContent = nome;
    menuEmail.textContent = email;

    profileModal.classList.remove("active");
});

// BOTÃO MODO ESCURO

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.classList.remove("fa-sun");
        themeToggle.classList.add("fa-moon");

    } else {

        themeToggle.classList.remove("fa-moon");
        themeToggle.classList.add("fa-sun");

    }

});

// BOTÃO ABRIR/FECHAR SIDEBAR

const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidebar");

toggleSidebar.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});