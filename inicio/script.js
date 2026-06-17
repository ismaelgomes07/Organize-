const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.addEventListener("click", () => {
    modal.classList.add("active");
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

// Carregar tarefas salvas
document.querySelectorAll('input[type="checkbox"]').forEach(box => {

    const task = box.dataset.task;

    if (localStorage.getItem(task) === "true") {
        box.checked = true;
    }

});

// Salvar estado
document.addEventListener("change", (e) => {

    if (!e.target.matches('input[type="checkbox"][data-task]')) return;

    const task = e.target.dataset.task;
    const status = e.target.checked;

    localStorage.setItem(task, status);

    document
        .querySelectorAll(`input[data-task="${task}"]`)
        .forEach(item => {
            item.checked = status;
        });

});

// Sidebar
const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidebar");

toggleSidebar.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});

// Notificações
const notificationBtn = document.getElementById("notificationBtn");
const notificationPanel = document.getElementById("notificationPanel");
const closeNotifications = document.getElementById("closeNotifications");

notificationBtn.addEventListener("click", () => {
    notificationPanel.classList.toggle("active");
});

closeNotifications.addEventListener("click", () => {
    notificationPanel.classList.remove("active");
});

document.addEventListener("click", (e) => {

    if (
        !notificationPanel.contains(e.target) &&
        !notificationBtn.contains(e.target)
    ) {
        notificationPanel.classList.remove("active");
    }

});

// Perfil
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

    if (
        !profileMenu.contains(e.target) &&
        !profileBtn.contains(e.target)
    ) {
        profileMenu.classList.remove("active");
    }

});

const openProfileModal =
    document.getElementById("openProfileModal");

const profileModal =
    document.getElementById("profileModal");

const closeProfileModal =
    document.getElementById("closeProfileModal");

openProfileModal.addEventListener("click", (e) => {

    e.preventDefault();

    profileMenu.classList.remove("active");

    profileModal.classList.add("active");

});

closeProfileModal.addEventListener("click", () => {
    profileModal.classList.remove("active");
});

window.addEventListener("click", (e) => {

    if (e.target === profileModal) {
        profileModal.classList.remove("active");
    }

});
// Modo escuro
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");

    } else {

        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");

    }

});

// ==========================
// TAREFAS DO CALENDÁRIO
// ==========================

const tarefas = JSON.parse(
    localStorage.getItem("tasks")
) || {};

const hoje = new Date();

const dataHoje =
`${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2,"0")}-${String(hoje.getDate()).padStart(2,"0")}`;

const tarefasDoDia =
tarefas[dataHoje] || [];

const container =
document.getElementById("tarefasHoje");


if (container) {

    container.innerHTML = "";

if (tarefasDoDia.length === 0) {

    container.innerHTML =
    "<p>Nenhuma tarefa para hoje.</p>";

} else {

    tarefasDoDia.forEach(tarefa => {

        const div = document.createElement("div");
        div.classList.add("task-item");

        const label = document.createElement("label");
        label.classList.add("modal-task");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.dataset.task = tarefa.title;
        checkbox.checked = localStorage.getItem(tarefa.title) === "true";

        checkbox.addEventListener("change", () => {
            localStorage.setItem(tarefa.title, checkbox.checked);

            document
                .querySelectorAll(`input[data-task="${tarefa.title}"]`)
                .forEach(item => {
                    item.checked = checkbox.checked;
                });
        });

        const span = document.createElement("span");
        span.className = "checkmark";

        label.appendChild(checkbox);
        label.appendChild(span);
        label.append(" " + tarefa.title);

        div.appendChild(label);
        container.appendChild(div);

    });

}
}

// Debug
console.log("Tasks:", tarefas);
console.log("Hoje:", dataHoje);
console.log("Tarefas do dia:", tarefasDoDia);
const modalTasks = document.querySelector(".modal-tasks");

if (modalTasks) {

    modalTasks.innerHTML = "";

    tarefasDoDia.forEach(tarefa => {

        const label = document.createElement("label");

        label.classList.add("modal-task");

label.innerHTML = `
    <input
        type="checkbox"
        data-task="${tarefa.title}"
        ${localStorage.getItem(tarefa.title) === "true" ? "checked" : ""}
    >
    <span class="checkmark"></span>
    ${tarefa.title}
`;
        modalTasks.appendChild(label);
        const checkbox = label.querySelector("input");

checkbox.addEventListener("change", () => {

    const status = checkbox.checked;

    localStorage.setItem(tarefa.title, status);

    document
        .querySelectorAll(`input[data-task="${tarefa.title}"]`)
        .forEach(item => {
            item.checked = status;
        });

});

    });

}
