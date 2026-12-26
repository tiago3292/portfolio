import imports from "/src/assets/imports";

const RepoList = [
    {
        id: 0,
        type: "full",
        title: "Flux",
        about: "App de finanças completo com autenticação de usuário",
        text: "Aplicativo de finanças pessoais. Registre seus gastos e ganhos para ter um controle organizado da sua renda. Desenvolvido como o sétimo projeto de um desafio de desenvolvimento de 12 meses, com foco em conceitos avançados de React e Python. O projeto também possui uma versão mobile (iOS e Android), feita com React Native e Expo, que consome a mesma API. Ela foi desenvolvida como um desafio pessoal de aprendizado em desenvolvimento mobile.",
        screenshot: imports.assets.flux,
        live: "https://github.com/tiago3292/flux/tree/main#comece-aqui",
        github: "https://github.com/tiago3292/kroma"
    },
    {
        id: 1,
        type: "full",
        title: "Kroma",
        about: "Planejador de conteúdo para redes sociais com IA",
        text: "O Kroma é um Micro SaaS de planejamento e agendamento de conteúdo para redes sociais com inteligência artificial. A partir de dois prompts fornecidos pelo usuário — um para imagem e outro para texto — a aplicação gera os conteúdos utilizando a API do Google Gemini (texto) e o cliente Gradio / Hugging Face (imagem), permitindo revisar, editar e agendar a publicação de cada post.",
        screenshot: imports.assets.kroma,
        live: "https://github.com/tiago3292/kroma",
        github: "https://github.com/tiago3292/kroma"
    },
    {
        id: 2,
        type: "full",
        title: "Meta Dashboard",
        about: "Um dashboard para relatórios de campanhas do Meta",
        text: "Dashboard para acompanhamento de campanhas do Meta Ads (Facebook/Instagram) em tempo real. Desenvolvido como projeto do Month 6 Challenge de um desafio de desenvolvimento de 12 meses, com foco em conceitos avançados de React.",
        screenshot: imports.assets.metadashboard,
        live: "https://github.com/tiago3292/meta-dashboard",
        github: "https://github.com/tiago3292/meta-dashboard"
    },
    {
        id: 3,
        type: "mini",
        title: "Blog API",
        about: "Uma simples API CRUD para um blog feito em Python",
        github: "https://github.com/tiago3292/blog-api"
    },
    {
        id: 4,
        type: "mini",
        title: "Blog Frontend",
        about: "Front end desenvolvido em React que se comunica com a API de blog",
        github: "https://github.com/tiago3292/blog-frontend"
    },
    {
        id: 5,
        type: "mini",
        title: "TaskTracker",
        about: "API de gerenciador de tarefas + frontend feito com Jinja2",
        github: "https://github.com/tiago3292/task-tracker-jinja"
    },
]

export default RepoList;