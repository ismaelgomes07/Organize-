window.addEventListener("DOMContentLoaded", () => {

    let nomeCompleto =
        localStorage.getItem("nomeUsuario");

    if (nomeCompleto) {

        let primeiroNome =
            nomeCompleto.split(" ")[0];

        document.getElementById("mensagem").textContent =
            `Olá, ${primeiroNome}! Como posso ajudar você?`;
    } else {

        document.getElementById("mensagem").textContent =
            "Olá! Como posso ajudar você?";
    }

});

const respostas = {

    saudacoes: [
        "oi",
        "olá",
        "ola",
        "eai",
        "e aí",
        "opa",
        "oie",
        "oii",
        "oiii",
        "bom dia",
        "boa tarde",
        "boa noite",
        "tudo bem",
        "como vai",
        "como você está",
        "fala",
        "fala aí",
        "salve",
        "hello",
        "hi",
        "fala chefe"
    ],

    despedidas: [
        "tchau",
        "xau",
        "adeus",
        "até logo",
        "até mais",
        "até amanhã",
        "até breve",
        "até a próxima",
        "até depois",
        "falou",
        "fui",
        "vou nessa",
        "to indo",
        "estou indo",
        "partiu",
        "flw",
        "vlw flw",
        "bye",
        "goodbye",
        "see you",
        "encerrar",
        "encerrar conversa",
        "encerrar chat",
        "sair",
        "fechar chat",
        "desligar",
        "tenho que ir",
        "preciso ir",
        "vou embora",
        "já vou",
        "é isso",
        "era só isso",
        "isso é tudo",
        "acabou",
        "fim",
        "finalizar",
        "finalizar conversa",
        "obrigado tchau",
        "valeu tchau",
        "até",
        "fui nessa",
        "fui indo",
        "vou sair",
        "estou saindo",
        "tô saindo",
        "até qualquer hora",
        "até daqui a pouco",
        "até mais tarde"
    ],

    planejamento: [
        "como me organizar",
        "como organizar meu dia",
        "como planejar minha semana",
        "preciso de ajuda para me organizar",
        "quero criar uma rotina",
        "como fazer um planejamento",
        "como organizar minhas tarefas",
        "não sei por onde começar",
        "como ser mais produtivo",
        "como administrar meu tempo",
        "como organizar meus estudos",
        "como montar um cronograma",
        "preciso planejar meu dia",
        "como definir prioridades",
        "tenho muitas tarefas",
        "como organizar minha agenda",
        "como criar hábitos",
        "quero melhorar minha rotina",
        "como evitar atrasos",
        "como me planejar melhor",
        "como organizar minha vida",
        "como separar tempo para tudo",
        "como criar metas",
        "como alcançar meus objetivos",
        "como organizar meu trabalho",
        "como planejar minhas atividades",
        "como fazer uma lista de tarefas",
        "como ter mais foco",
        "como evitar procrastinação",
        "como controlar meu tempo",
        "como organizar compromissos",
        "como planejar o mês",
        "como planejar o semestre",
        "como organizar minhas prioridades",
        "como manter uma rotina",
        "como ser mais organizado",
        "como gerenciar tarefas",
        "preciso de um cronograma",
        "como dividir minhas tarefas",
        "como equilibrar estudos e trabalho",
        "como organizar minha semana de estudos",
        "como controlar minhas atividades",
        "como fazer um plano diário",
        "como melhorar minha produtividade",
        "como me preparar para provas",
        "como planejar meus objetivos",
        "como organizar meu tempo livre",
        "como criar um planejamento eficiente",
        "como ter uma rotina organizada",
        "me ajude a me organizar"
    ],

    estudos: [
        "como estudar melhor",
        "como criar um cronograma de estudos",
        "preciso estudar para uma prova",
        "como ter mais foco nos estudos",
        "não consigo me concentrar",
        "como memorizar conteúdos",
        "como revisar matéria",
        "como organizar meus estudos",
        "como estudar para o enem",
        "como estudar para vestibular",
        "como evitar distrações",
        "como aprender mais rápido",
        "quanto tempo devo estudar por dia",
        "como melhorar minhas notas",
        "como criar uma rotina de estudos",
        "estou com dificuldade em estudar",
        "como me preparar para uma prova",
        "como estudar matemática",
        "como estudar português",
        "como estudar história",
        "como estudar geografia",
        "como estudar ciências",
        "como estudar inglês",
        "como fazer resumos",
        "como fazer mapas mentais",
        "como tomar notas eficientes",
        "como estudar sozinho",
        "como revisar para uma prova",
        "como manter a disciplina nos estudos",
        "como parar de procrastinar nos estudos",
        "não tenho vontade de estudar",
        "como estudar todos os dias",
        "como organizar matérias",
        "como dividir meu tempo de estudo",
        "como estudar para concursos",
        "como me concentrar mais",
        "como lembrar do que estudei",
        "como estudar em casa",
        "como criar hábitos de estudo",
        "como aproveitar melhor o tempo",
        "como estudar sem ficar cansado",
        "como melhorar meu desempenho escolar",
        "como me preparar para o vestibular",
        "como estudar para trabalhos escolares",
        "como ter mais produtividade nos estudos",
        "como criar metas de estudo",
        "como fazer exercícios de revisão",
        "como aprender um assunto difícil",
        "como estudar de forma eficiente",
        "me ajude a estudar"
    ],

    gestaoTempo: [
        "como administrar meu tempo",
        "como organizar meu horário",
        "não tenho tempo para nada",
        "como aproveitar melhor meu tempo",
        "como criar uma rotina",
        "como planejar meu dia",
        "como dividir meu tempo",
        "como ser mais produtivo",
        "como gerenciar meu tempo",
        "como evitar perder tempo",
        "como organizar minha agenda",
        "como controlar meu tempo",
        "como fazer mais coisas no dia",
        "como equilibrar estudos e trabalho",
        "como organizar meus compromissos",
        "como ter mais tempo livre",
        "como criar horários fixos",
        "como cumprir meus horários",
        "como parar de me atrasar",
        "como ser mais pontual",
        "como planejar minha semana",
        "como organizar minhas tarefas",
        "como definir prioridades",
        "como criar um cronograma",
        "como evitar distrações",
        "como focar melhor",
        "como aumentar minha produtividade",
        "como usar meu tempo melhor",
        "como evitar procrastinação",
        "como administrar várias tarefas",
        "como terminar minhas tarefas mais rápido",
        "como manter uma rotina organizada",
        "como controlar meus horários",
        "como planejar meu mês",
        "como organizar meu tempo de estudo",
        "como organizar meu tempo de trabalho",
        "como fazer uma lista de tarefas",
        "como priorizar atividades",
        "como criar hábitos produtivos",
        "como aproveitar o dia",
        "como não esquecer compromissos",
        "como organizar minhas atividades",
        "como ter mais disciplina",
        "como manter o foco",
        "como evitar atrasos",
        "como ser mais eficiente",
        "como administrar meu dia melhor",
        "preciso de ajuda com meu tempo",
        "não consigo organizar meu horário",
        "me ajude a gerenciar meu tempo"
    ],

    metas: [
        "como criar metas",
        "como definir objetivos",
        "quero alcançar minhas metas",
        "como atingir meus objetivos",
        "preciso de ajuda com minhas metas",
        "como estabelecer metas realistas",
        "como planejar minhas metas",
        "como organizar meus objetivos",
        "não consigo cumprir minhas metas",
        "como manter o foco nos meus objetivos",
        "como acompanhar meu progresso",
        "como criar metas para este ano",
        "como definir metas para o futuro",
        "quero melhorar minhas metas",
        "como criar um plano de ação",
        "como alcançar um grande objetivo",
        "como dividir uma meta em etapas",
        "como ter disciplina para cumprir metas",
        "como manter a motivação",
        "como alcançar meus sonhos",
        "como definir prioridades para minhas metas",
        "como criar metas de estudo",
        "como criar metas profissionais",
        "como criar metas pessoais",
        "como medir meu progresso",
        "como saber se estou evoluindo",
        "como criar metas semanais",
        "como criar metas mensais",
        "como criar metas diárias",
        "como organizar meus planos",
        "como transformar objetivos em ações",
        "como concluir minhas metas",
        "como evitar desistir dos meus objetivos",
        "como me comprometer com minhas metas",
        "como criar objetivos claros",
        "como planejar meu crescimento pessoal",
        "como melhorar meu desempenho",
        "como manter a constância",
        "como alcançar resultados mais rápido",
        "como superar obstáculos nas minhas metas",
        "como criar hábitos para atingir objetivos",
        "como me manter motivado",
        "como definir metas alcançáveis",
        "como planejar meu futuro",
        "como organizar minhas conquistas",
        "como ter mais determinação",
        "como criar um cronograma para minhas metas",
        "como realizar meus objetivos",
        "como atingir resultados melhores",
        "me ajude a definir metas"
    ],

    desanimo: [
        "estou desanimado",
        "não tenho motivação",
        "estou sem vontade",
        "não consigo começar",
        "estou cansado de tudo",
        "não tenho energia",
        "estou desmotivado",
        "não consigo focar",
        "quero desistir",
        "estou sem ânimo",
        "não vejo resultados",
        "não consigo continuar",
        "estou frustrado",
        "não estou rendendo",
        "estou perdido",
        "não sei o que fazer",
        "estou sem inspiração",
        "não tenho disposição",
        "não consigo me concentrar",
        "não tenho vontade de estudar",
        "não tenho vontade de trabalhar",
        "estou sobrecarregado",
        "estou estressado",
        "estou desanimado com meus estudos",
        "estou desanimado com meu trabalho",
        "não acredito que vou conseguir",
        "estou sem esperança",
        "não consigo sair do lugar",
        "me sinto incapaz",
        "não consigo manter a rotina",
        "estou sem confiança",
        "não tenho forças para continuar",
        "estou desmotivado hoje",
        "não consigo terminar minhas tarefas",
        "estou muito cansado",
        "não tenho interesse em nada",
        "não consigo me organizar",
        "sinto que não evoluo",
        "não estou conseguindo produzir",
        "estou sem foco",
        "não consigo me disciplinar",
        "não sei como melhorar",
        "não consigo criar hábitos",
        "estou sem objetivos",
        "não tenho vontade de sair da cama",
        "preciso de motivação",
        "como sair do desânimo",
        "como voltar a ter ânimo",
        "me sinto desmotivado",
        "me ajude a me motivar"
    ],

    listaTarefas: [
        "criar lista de tarefas",
        "fazer lista de tarefas",
        "quero organizar minhas tarefas",
        "mostrar minhas tarefas",
        "adicionar tarefa",
        "remover tarefa",
        "editar tarefa",
        "listar tarefas",
        "organizar atividades",
        "planejar tarefas",
        "quais são minhas tarefas",
        "criar checklist",
        "marcar tarefa como concluída",
        "concluir tarefa",
        "apagar tarefa",
        "nova tarefa",
        "preciso de uma lista",
        "como organizar minhas tarefas",
        "como criar uma checklist",
        "como gerenciar tarefas",
        "quero ver minhas atividades",
        "tenho muitas tarefas",
        "preciso organizar minhas atividades",
        "quero adicionar um compromisso",
        "quero adicionar uma atividade",
        "mostrar atividades pendentes",
        "mostrar tarefas concluídas",
        "como priorizar tarefas",
        "quais tarefas devo fazer primeiro",
        "organizar tarefas por prioridade",
        "criar tarefas para hoje",
        "criar tarefas para amanhã",
        "mostrar agenda",
        "adicionar lembrete",
        "criar lembrete",
        "listar compromissos",
        "mostrar compromissos",
        "gerenciar minhas tarefas",
        "quero uma lista organizada",
        "preciso planejar minhas atividades",
        "adicionar meta à lista",
        "organizar meu dia",
        "planejar meu dia",
        "quero controlar minhas tarefas",
        "mostrar tarefas do dia",
        "mostrar tarefas da semana",
        "quero atualizar uma tarefa",
        "preciso de ajuda com tarefas",
        "como acompanhar minhas tarefas",
        "me ajude a organizar minhas tarefas"
    ],

    ajuda: [
        "ajuda",
        "preciso de ajuda",
        "o que você faz",
        "como funciona",
        "quais são seus comandos",
        "menu",
        "comandos disponíveis",
        "como você pode me ajudar",
        "o que posso perguntar",
        "me ajude",
        "não sei por onde começar",
        "quero entender o sistema",
        "como usar o site",
        "como usar o chatbot",
        "explique suas funções",
        "quais recursos você tem",
        "quero suporte",
        "tenho uma dúvida",
        "como criar uma rotina",
        "como me organizar",
        "como planejar meu dia",
        "como organizar meus estudos",
        "como criar metas",
        "como aumentar minha produtividade",
        "como administrar meu tempo",
        "como evitar procrastinação",
        "como fazer uma lista de tarefas",
        "como manter o foco",
        "como me motivar",
        "como criar hábitos",
        "como melhorar minha rotina",
        "como organizar minha agenda",
        "como acompanhar meu progresso",
        "como definir prioridades",
        "como planejar minha semana",
        "como alcançar meus objetivos",
        "como estudar melhor",
        "como trabalhar melhor",
        "como equilibrar estudos e trabalho",
        "como controlar meu tempo",
        "como usar lembretes",
        "como organizar compromissos",
        "como criar um cronograma",
        "quero dicas de organização",
        "quero dicas de produtividade",
        "me dê uma sugestão",
        "o que você recomenda",
        "quero uma orientação",
        "como posso melhorar",
        "preciso de orientação"
    ]


};

function responder(pergunta) {

    pergunta = pergunta.toLowerCase();

    if (
        respostas.saudacoes.some(
            saldaçao =>
                pergunta.toLowerCase().includes(saldaçao)
        )
    ) {
        return "Olá! 👋 Como posso ajudar você a se organizar hoje?";
    }

    if (
        respostas.despedidas.some(
            planejar =>
                pergunta.toLowerCase().includes(planejar)
        )
    ) {
        return "Até a próxima! 😊 Estarei aqui quando precisar.";
    }

    if (
        respostas.planejamento.some(
            despedida =>
                pergunta.toLowerCase().includes(despedida)
        )
    ) {
        return "Um bom planejamento começa definindo suas prioridades. Escolha as tarefas mais importantes do dia e organize-as em uma ordem que faça sentido para você.";
    }

    if (
        respostas.estudos.some(
            estudo =>
                pergunta.toLowerCase().includes(estudo)
        )
    ) {
        return "Para aprender melhor, tente estudar em um ambiente silencioso e livre de distrações. Isso ajuda sua concentração e melhora a absorção do conteúdo.";
    }

    if (
        respostas.gestaoTempo.some(
            Tempo =>
                pergunta.toLowerCase().includes(Tempo)
        )
    ) {
        return "Administrar bem o tempo não significa fazer tudo ao mesmo tempo, mas sim dedicar o momento certo para cada atividade.";
    }

    if (
        respostas.metas.some(
            meta =>
                pergunta.toLowerCase().includes(meta)
        )
    ) {
        return  "Definir metas claras é o primeiro passo para alcançar resultados. Quanto mais específico for o objetivo, mais fácil será acompanhar seu progresso.";
    }

    if (
        respostas.desanimo.some(
            desanimar =>
                pergunta.toLowerCase().includes(desanimar)
        )
    ) {
        return "Se você está se sentindo sem motivação, tente começar com uma tarefa simples. Muitas vezes, a ação vem antes da motivação.";
    }

    if (
        respostas.listaTarefas.some(
            Tarefas =>
                pergunta.toLowerCase().includes(Tarefas)
        )
    ) {
        return "Uma lista de tarefas ajuda a visualizar melhor suas responsabilidades e evita que compromissos importantes sejam esquecidos.";
    }

    if (
        respostas.ajuda.some(
            ajudar =>
                pergunta.toLowerCase().includes(ajudar)
        )
    ) {
        return  "Estou aqui para ajudar você a se organizar melhor. Posso oferecer dicas sobre planejamento, estudos, produtividade e gerenciamento do tempo.";
    }

    return "Não entendi sua pergunta.";
}

function enviarPergunta() {

    const input =
        document.getElementById("pergunta");

    const chat =
        document.getElementById("chat");

    const pergunta =
        input.value.trim();

    if (pergunta === "") {
        return;
    }

    // Esconde a mensagem inicial
    document.getElementById("mensagem").style.display = "none";

    let resposta =
        responder(pergunta);

    chat.innerHTML += `
        <div class="usuario">
            <strong>Você:</strong><br>
            ${pergunta}
        </div>

        <div class="bot">
            <strong>Organize+:</strong><br>
            ${resposta}
        </div>
    `;

    input.value = "";

    chat.scrollTop =
        chat.scrollHeight;
}

document.getElementById("pergunta")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            enviarPergunta();
        }

    });

const toggleSidebar = document.getElementById("toggleSidebar");
const sidebar = document.querySelector(".sidebar");

if(localStorage.getItem("sidebar") === "closed"){
    sidebar.classList.add("closed");
}

toggleSidebar.addEventListener("click", () => {

    sidebar.classList.toggle("closed");

    if(sidebar.classList.contains("closed")){
        localStorage.setItem("sidebar", "closed");
    } else {
        localStorage.setItem("sidebar", "open");
    }

});

const notificationBtn =
    document.getElementById("notificationBtn");

const notificationPanel =
    document.getElementById("notificationPanel");

notificationBtn.addEventListener("click", () => {
    notificationPanel.classList.toggle("active");
});

document.addEventListener("click", (e) => {

    if (
        !notificationBtn.contains(e.target) &&
        !notificationPanel.contains(e.target)
    ) {
        notificationPanel.classList.remove("active");
    }

});

const closeNotifications =
    document.getElementById("closeNotifications");

closeNotifications.addEventListener("click", () => {
    notificationPanel.classList.remove("active");
});

// MODO ESCURO

const themeToggle = document.getElementById("themeToggle");

// Carregar tema salvo
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.classList.remove("fa-sun");
    themeToggle.classList.add("fa-moon");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {

        themeToggle.classList.remove("fa-sun");
        themeToggle.classList.add("fa-moon");

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.classList.remove("fa-moon");
        themeToggle.classList.add("fa-sun");

        localStorage.setItem("theme", "light");
    }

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

    if (
        !profileBtn.contains(e.target) &&
        !profileMenu.contains(e.target)
    ) {
        profileMenu.classList.remove("active");
    }

});

const openProfileModal = document.getElementById("openProfileModal");
const profileModal = document.getElementById("profileModal");

openProfileModal.addEventListener("click", (e) => {

    e.preventDefault();

    profileMenu.classList.remove("active");
    profileModal.classList.add("active");

});

const closeProfileModal =
    document.getElementById("closeProfileModal");

closeProfileModal.addEventListener("click", () => {
    profileModal.classList.remove("active");
});

profileModal.addEventListener("click", (e) => {

    if (e.target === profileModal) {
        profileModal.classList.remove("active");
    }

});

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");

const menuName = document.getElementById("menuName");
const menuEmail = document.getElementById("menuEmail");

const saveProfile = document.getElementById("saveProfile");

saveProfile.addEventListener("click", () => {

    const nome = profileName.value;
    const email = profileEmail.value;

    console.log("Nome:", nome);
    console.log("Email:", email);

    // Salva
    localStorage.setItem("nomeUsuario", nome);
    localStorage.setItem("userEmail", email);

    // Atualiza o menu do perfil
    menuName.textContent = nome;
    menuEmail.textContent = email;

    // Atualiza a saudação
    let primeiroNome = nome.split(" ")[0];

    document.getElementById("mensagem").textContent =
        `Olá, ${primeiroNome}! Como posso ajudar você?`;

    alert("Perfil atualizado com sucesso!");

    profileModal.classList.remove("active");

});

profileName.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        saveProfile.click();
    }
});

profileEmail.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        saveProfile.click();
    }
});

if (localStorage.getItem("nomeUsuario")) {
    menuName.textContent =
        localStorage.getItem("nomeUsuario");

    profileName.value =
        localStorage.getItem("nomeUsuario");
}

if (localStorage.getItem("userEmail")) {
    menuEmail.textContent =
        localStorage.getItem("userEmail");

    profileEmail.value =
        localStorage.getItem("userEmail");
}