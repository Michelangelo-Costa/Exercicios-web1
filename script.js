// ===========================================
// Portfolio - Desenvolvimento Web 1
// ===========================================

const projects = [
    {
        name: "Vertigo - Pagina de Login",
        url: "https://michelangelo-costa.github.io/Pagina-de-Login/",
        image: "Assets/logo_Vertigo.svg",
        description: "Interface de autenticacao com design moderno e formulario responsivo",
        tags: ["HTML", "CSS", "UX Design"]
    },
    {
        name: "Pagina de Receitas",
        url: "https://michelangelo-costa.github.io/unidade1/",
        image: "Assets/logo_receitas.png",
        description: "Layout semantico para exibicao de receitas culinárias",
        tags: ["HTML", "CSS", "Layout"]
    },
    {
        name: "Travelgram - Perfil de Viagens",
        url: "https://michelangelo-costa.github.io/perfil-viagens/",
        image: "Assets/logo_Perfil-viagens.svg",
        description: "Perfil social inspirado no Instagram para compartilhar viagens",
        tags: ["HTML", "CSS", "Grid"]
    },
    {
        name: "Estrelas do Amanha - Formulario",
        url: "https://michelangelo-costa.github.io/formulario/",
        image: "Assets/logo_Form.svg",
        description: "Formulario de inscricao com validacao e campos interativos",
        tags: ["HTML", "CSS", "Forms"]
    },
    {
        name: "Tech News - Portal de Noticias",
        url: "https://michelangelo-costa.github.io/exercicio-news/",
        image: "Assets/logo_Tech-News.svg",
        description: "Layout de portal de noticias com cards e grid responsivo",
        tags: ["HTML", "CSS", "Grid", "Flexbox"]
    },
    {
        name: "Portfolio Pessoal",
        url: "https://michelangelo-costa.github.io/Portfolio-web/",
        image: "Assets/logo_portfolio.svg",
        description: "Portfolio profissional com secoes de servicos e contato",
        tags: ["HTML", "CSS", "Responsivo"]
    },
    {
        name: "Conversor de Moedas",
        url: "https://michelangelo-costa.github.io/conversor-moedas/",
        image: "Assets/logo_moedas.png",
        description: "Aplicacao JavaScript para conversao entre moedas",
        tags: ["JavaScript", "API", "DOM"]
    },
    {
        name: "Sistema de Reembolso",
        url: "https://michelangelo-costa.github.io/Projeto-Rembolso/",
        image: "Assets/logo.Projeto_Rembolso.svg",
        description: "Gerenciador de despesas com calculo automatico de reembolsos",
        tags: ["JavaScript", "DOM", "Logica"]
    },
    {
        name: "Lista de Compras",
        url: "https://michelangelo-costa.github.io/Lista-Compras/",
        image: "Assets/logo_compras.png",
        description: "Aplicacao CRUD para gerenciar itens de compras",
        tags: ["JavaScript", "CRUD", "LocalStorage"]
    },
    {
        name: "Hair Day - Agendamento",
        url: "https://michelangelo-costa.github.io/Corte-Cabelo/",
        image: "Assets/logo_hair day.svg",
        description: "Sistema de agendamento para salao de beleza com selecao de horarios",
        tags: ["JavaScript", "API", "Modulos"]
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeProjects();
    initializeCursorGlow();
    initializeNavigation();
    initializeScrollObserver();
});

// Render project cards
function initializeProjects() {
    const projectsGrid = document.getElementById('projectsGrid');
    
    projects.forEach((project, index) => {
        const projectCard = document.createElement('a');
        projectCard.href = project.url;
        projectCard.target = '_blank';
        projectCard.rel = 'noopener noreferrer';
        projectCard.className = 'project-card';
        
        const tagsHTML = project.tags
            .map(tag => `<span class="project-tag">${tag}</span>`)
            .join('');
        
        projectCard.innerHTML = `
            <div class="project-content">
                <div class="project-icon">
                    <img src="${project.image}" alt="${project.name}" onerror="this.parentElement.innerHTML='<svg viewBox=\\'0 0 24 24\\' fill=\\'currentColor\\'><path d=\\'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z\\'/></svg>'">
                </div>
                <div class="project-info">
                    <div class="project-header">
                        <h3 class="project-name">${project.name}</h3>
                        <span class="project-arrow">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M7 17L17 7M17 7H7M17 7V17"/>
                            </svg>
                        </span>
                    </div>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tags">${tagsHTML}</div>
                </div>
            </div>
        `;
        
        projectsGrid.appendChild(projectCard);
    });
}

// Cursor glow effect
function initializeCursorGlow() {
    const cursorGlow = document.getElementById('cursorGlow');
    
    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    });
}

// Navigation active state
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Scroll observer for navigation
function initializeScrollObserver() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        if (section.id) {
            observer.observe(section);
        }
    });
}
