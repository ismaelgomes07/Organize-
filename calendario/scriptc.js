const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");

const modal = document.getElementById("taskModal");

const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");
const closeBtn = document.querySelector(".close");
const dayTasksModal =
document.getElementById("dayTasksModal");

const tasksList =
document.getElementById("tasksList");

const closeDayTasks =
document.getElementById("closeDayTasks");

const addTaskBtn =
document.getElementById("addTaskBtn");

const taskDetailsModal =
document.getElementById("taskDetailsModal");
const deleteTaskBtn =
document.getElementById("deleteTaskBtn");

const detailTitle =
document.getElementById("detailTitle");

const detailDescription =
document.getElementById("detailDescription");

const closeTaskDetails =
document.getElementById("closeTaskDetails");

const titleInput = document.getElementById("taskTitle");
const descriptionInput = document.getElementById("taskDescription");
const dateInput = document.getElementById("taskDate");

const toggleMenu = document.getElementById("toggleMenu");
const sidebar = document.getElementById("sidebar");

let currentDate = new Date();
let selectedDate = null;

let tasks =
JSON.parse(localStorage.getItem("tasks")) || {};
let selectedTaskIndex = null;

/* MENU LATERAL */

toggleMenu.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});
/* MESES */

const months = [
    "Janeiro","Fevereiro","Março","Abril",
    "Maio","Junho","Julho","Agosto",
    "Setembro","Outubro","Novembro","Dezembro"
];

/* CALENDÁRIO */

function renderCalendar(){

    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = `${months[month]} de ${year}`;

    const firstDay = new Date(year, month, 1).getDay();

    const totalDays = new Date(year, month + 1, 0).getDate();

    for(let i = 0; i < firstDay; i++){

        const empty = document.createElement("div");
        calendar.appendChild(empty);

    }

    for(let day = 1; day <= totalDays; day++){

        const cell = document.createElement("div");

        cell.classList.add("day");

        const dateKey =
`${year}-${String(month + 1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

        cell.innerHTML =
        `<div class="day-number">${day}</div>`;

if(tasks[dateKey] && tasks[dateKey].length > 0){

    const task = document.createElement("div");

    task.classList.add("task");

    task.textContent = tasks[dateKey][0].title;

    task.style.background = tasks[dateKey][0].color;

    cell.appendChild(task);

    // Mostra quantas tarefas ainda existem nesse dia
    if(tasks[dateKey].length > 1){

        const more = document.createElement("div");

        more.classList.add("more-tasks");

        more.textContent = `+${tasks[dateKey].length - 1}`;

        cell.appendChild(more);

    }
}
        cell.addEventListener("click", () => {

    selectedDate = dateKey;

    if(tasks[dateKey] && tasks[dateKey].length > 0){

        abrirListaDeTarefas(dateKey);

    }else{

        dateInput.value =
        `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;

        modal.style.display = "flex";

    }

});
        calendar.appendChild(cell);
    }
}

/* SALVAR TAREFA */

saveBtn.addEventListener("click", () => {

    if(titleInput.value.trim() === "") return;

if(!tasks[selectedDate]){
    tasks[selectedDate] = [];
}

tasks[selectedDate].push({
    title: titleInput.value,
    description: descriptionInput.value,
    color: selectedColor
});
localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
);
console.log("TAREFAS SALVAS:", tasks);

    titleInput.value = "";
    descriptionInput.value = "";

    modal.style.display = "none";
    selectedColor = "#5db8c1";
colorPicker.color.hexString = selectedColor;

    renderCalendar();

});
function abrirListaDeTarefas(dateKey){

    tasksList.innerHTML = "";

    tasks[dateKey].forEach((task, index) => {

       const item = document.createElement("div");

item.classList.add("task");

item.textContent = task.title;

// Aplica a cor que foi salva na tarefa
item.style.backgroundColor = task.color || "#5db8c1";

        item.addEventListener("click", () => {
            selectedTaskIndex = index;

            detailTitle.textContent =
            task.title;

            detailDescription.textContent =
            task.description;

            taskDetailsModal.classList.add("active");

        });

        tasksList.appendChild(item);

    });

    dayTasksModal.classList.add("active");

}

/* FECHAR MODAL */

function fecharModal(){

    modal.style.display = "none";
    

    titleInput.value = "";
    descriptionInput.value = "";

}
closeDayTasks.addEventListener("click", () => {

    dayTasksModal.classList.remove("active");

});

closeTaskDetails.addEventListener("click", () => {

    taskDetailsModal.classList.remove("active");

});
deleteTaskBtn.addEventListener("click", () => {

    tasks[selectedDate].splice(
        selectedTaskIndex,
        1
    );

    if(tasks[selectedDate].length === 0){
        delete tasks[selectedDate];
    }

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    taskDetailsModal.classList.remove("active");

    renderCalendar();

    if(tasks[selectedDate]){
        abrirListaDeTarefas(selectedDate);
    }else{
        tasksList.innerHTML =
        "<p>Nenhuma tarefa neste dia.</p>";
    }

});

cancelBtn.addEventListener("click", fecharModal);

closeBtn.addEventListener("click", fecharModal);

/* FECHAR CLICANDO FORA */

window.addEventListener("click", (e) => {

    if(e.target === modal){

        fecharModal();

    }

});

/* NAVEGAÇÃO DOS MESES */

document.getElementById("prevMonth")
.addEventListener("click", () => {

    currentDate.setMonth(
        currentDate.getMonth() - 1
    );

    renderCalendar();

});

document.getElementById("nextMonth")
.addEventListener("click", () => {

    currentDate.setMonth(
        currentDate.getMonth() + 1
    );

    renderCalendar();

});

/* INICIAR */

renderCalendar();
/* =========================
   NOTIFICAÇÕES
========================= */

const notificationBtn =
document.getElementById("notificationBtn");

const notificationPanel =
document.getElementById("notificationPanel");

const closeNotifications =
document.getElementById("closeNotifications");

notificationBtn.addEventListener("click", () => {

    notificationPanel.classList.toggle("active");

    profileMenu.classList.remove("active");

});

closeNotifications.addEventListener("click", () => {

    notificationPanel.classList.remove("active");

});

/* =========================
   PERFIL
========================= */

/* =========================
   PERFIL
========================= */

const profileBtn =
document.getElementById("profileBtn");

const profileMenu =document.getElementById("profileMenu");

const closeProfile =
document.getElementById("closeProfile");

/* MODAL DE PERFIL */

const profileModal =
document.getElementById("profileModal");

const closeProfileModal =
document.getElementById("closeProfileModal");

/* ABRIR MENU PEQUENO */

profileBtn.addEventListener("click", () => {

    profileMenu.classList.toggle("active");

    notificationPanel.classList.remove("active");

});

/* FECHAR MENU PEQUENO */

closeProfile.addEventListener("click", () => {

    profileMenu.classList.remove("active");

});

/* ABRIR MODAL AO CLICAR EM PERFIL */

document
.querySelector(".profile-item")
.addEventListener("click", (e) => {

    e.preventDefault();

    profileMenu.classList.remove("active");

    profileModal.classList.add("active");

});

/* FECHAR MODAL */

closeProfileModal.addEventListener("click", () => {

    profileModal.classList.remove("active");

});

/* FECHAR CLICANDO FORA */

profileModal.addEventListener("click", (e) => {

    if(e.target === profileModal){

        profileModal.classList.remove("active");

    }

});
/* =========================
   MODO ESCURO
========================= */
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.classList.remove("fa-sun");
        themeBtn.classList.add("fa-moon");
    }else{
        themeBtn.classList.remove("fa-moon");
        themeBtn.classList.add("fa-sun");
    }

});
/* =========================
   RODA CROMÁTICA
========================= */

const colorBtn =
document.getElementById("colorPickerBtn");

const colorModal =
document.getElementById("colorWheelModal");

const closeWheel =
document.getElementById("closeColorWheel");

let selectedColor = "#5db8c1";

const colorPicker = new iro.ColorPicker("#colorWheel", {
    width: 220,
    color: selectedColor
});

colorPicker.on("color:change", function(color){

    selectedColor = color.hexString;

});

colorBtn.addEventListener("click", () => {

    colorModal.style.display = "flex";

});

closeWheel.addEventListener("click", () => {

    colorModal.style.display = "none";

});
addTaskBtn.addEventListener("click", () => {

    dayTasksModal.classList.remove("active");

    titleInput.value = "";
    descriptionInput.value = "";

    modal.style.display = "flex";

});