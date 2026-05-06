const portfolioProjects = [
  {
    id: 1,
    name: "Sistema de Formulários Corporativos",
    categories: ["Web", "Banco de Dados"],
    description: "Sistema web para criação, resposta e gestão de formulários internos, com permissões, geração de PDF, envio de e-mails, controle de status, versões e respostas.",
    technologies: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "DOMPDF", "PHPMailer"],
    represents: "Minha evolução em sistemas web completos, com regras de negócio, banco de dados e experiência do usuário.",
    problem: "Centraliza formulários internos e reduz controles manuais espalhados por e-mail, planilhas e processos informais.",
    learning: "Aprendi a conectar regras de negócio, permissões, banco de dados, geração de documentos e comunicação por e-mail em uma experiência única.",
    competencies: "Modelagem de dados, CRUD, autenticação, validações, UX operacional, documentação e manutenção de sistemas web."
  },
  {
    id: 2,
    name: "CAFJiraBot",
    categories: ["Automação", "Integração"],
    description: "Automação para processar dados operacionais, formatar arquivos, abrir chamados no Jira e acompanhar informações em um painel.",
    technologies: ["Python", "Electron", "JavaScript", "MySQL", "Jira API"],
    represents: "Minha paixão por automação, integração de sistemas e ganho de eficiência operacional.",
    problem: "Diminui tarefas repetitivas de abertura, organização e acompanhamento de chamados operacionais.",
    learning: "Ganhei prática em automação de fluxo completo, integração com API, manipulação de dados e criação de painel para acompanhamento.",
    competencies: "Automação, APIs, processamento de arquivos, integração com Jira, banco de dados e visão de processo."
  },
  {
    id: 3,
    name: "SSA - Sistema de Status de Automações",
    categories: ["Dashboard", "Automação"],
    description: "Dashboard para centralizar, monitorar e controlar sistemas e automações em um único lugar.",
    technologies: ["Python", "Flask ou Node.js", "HTML", "CSS", "JavaScript"],
    represents: "Minha visão de governança, monitoramento e organização de processos.",
    problem: "Evita falta de visibilidade sobre automações, execuções, falhas e status de processos críticos.",
    learning: "Aprendi a pensar em monitoramento, disponibilidade, painel de controle e clareza para operação diária.",
    competencies: "Dashboard, organização de serviços, visualização de dados, controle de status e arquitetura inicial de monitoramento."
  },
  {
    id: 4,
    name: "Sistema de Alerta via WhatsApp",
    categories: ["Automação"],
    description: "Automação para leitura de dados, verificação de condições e envio de alertas via WhatsApp Web.",
    technologies: ["Python", "Selenium", "SharePoint", "JSON"],
    represents: "Aplicação prática da tecnologia para resolver problemas operacionais em tempo real.",
    problem: "Transforma verificações manuais em alertas automatizados para reação mais rápida a situações importantes.",
    learning: "Aprendi a lidar com dados externos, regras condicionais, automação web e envio de mensagens em fluxo controlado.",
    competencies: "Selenium, leitura de dados, automação de alertas, estruturação JSON e rotinas operacionais."
  },
  {
    id: 5,
    name: "Sincronização Excel com Google Sheets",
    categories: ["Integração", "Banco de Dados"],
    description: "Script para comparar dados locais com uma planilha online, inserir novas informações e manter bases atualizadas.",
    technologies: ["Python", "Pandas", "Google Sheets API", "Excel"],
    represents: "Integração de dados e automação de rotinas repetitivas.",
    problem: "Reduz retrabalho ao manter dados locais e online sincronizados com regras claras de comparação.",
    learning: "Aprendi a comparar bases, tratar divergências, consumir API e automatizar atualizações em planilhas online.",
    competencies: "Pandas, integração de APIs, tratamento de planilhas, comparação de dados e rotinas de sincronização."
  },
  {
    id: 6,
    name: "Robô de Envio de E-mails",
    categories: ["Automação"],
    description: "Script para envio automático de relatórios com anexos usando SMTP.",
    technologies: ["Python", "SMTP", "Office 365", "Arquivos locais"],
    represents: "Automação simples, objetiva e útil para ganho de produtividade.",
    problem: "Evita envio manual de relatórios recorrentes e reduz o risco de esquecimento ou atraso.",
    learning: "Aprendi a montar mensagens, anexar arquivos, lidar com autenticação SMTP e transformar uma rotina simples em automação confiável.",
    competencies: "Python, SMTP, automação de relatórios, manipulação de arquivos e produtividade operacional."
  }
];

function createProjectCard(project) {
  const article = document.createElement("article");
  article.className = "project-card reveal visible";
  article.innerHTML = `
    <span class="project-category">${project.categories.join(" / ")}</span>
    <h3>${project.name}</h3>
    <p>${project.description}</p>
    <ul class="project-techs" aria-label="Tecnologias do projeto">
      ${project.technologies.slice(0, 4).map((tech) => `<li>${tech}</li>`).join("")}
    </ul>
    <button class="btn btn-secondary" type="button" data-project-id="${project.id}">Ver detalhes</button>
  `;

  return article;
}

function renderProjects(filter = "Todos") {
  const projectGrid = document.querySelector("#project-grid");

  if (!projectGrid) {
    return;
  }

  const filteredProjects = filter === "Todos"
    ? portfolioProjects
    : portfolioProjects.filter((project) => project.categories.includes(filter));

  projectGrid.innerHTML = "";
  filteredProjects.forEach((project) => {
    projectGrid.appendChild(createProjectCard(project));
  });
}

function getProjectById(projectId) {
  return portfolioProjects.find((project) => project.id === Number(projectId));
}
