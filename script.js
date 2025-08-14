document.addEventListener('DOMContentLoaded', function() {
    // Menu Mobile
    function setupMobileMenu() {
        const hamburgerMenu = document.getElementById('hamburgerMenu');
        const navLinks = document.querySelector('.nav-links');
        
        if (!hamburgerMenu || !navLinks) return;
        
        hamburgerMenu.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Fechar menu ao clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburgerMenu.classList.remove('active');
            });
        });
    }

    // Scroll suave para links internos
    function setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;
                
                const offset = 80; // Altura da navbar
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                
                window.scrollTo({
                    top: targetPosition - offset,
                    behavior: 'smooth'
                });
                
                // Atualiza a URL sem recarregar a página
                history.pushState(null, null, targetId);
            });
        });
    }

    // Efeito de scroll na navbar
    function setupNavbarScrollEffect() {
        const navbar = document.querySelector('.navbar');
        if (!navbar) return;
        
        window.addEventListener('scroll', function() {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
        
        // Inicializa o estado
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }

    // Animação dos elementos ao aparecer na tela
    function setupScrollAnimations() {
        const elements = document.querySelectorAll('.card, .feature-card, .gamification-card');
        if (elements.length === 0) return;
        
        // Configura animações iniciais
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        });
        
        const checkVisibility = function() {
            const windowHeight = window.innerHeight;
            const triggerPoint = windowHeight * 0.8;
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                
                if (elementPosition < triggerPoint) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }
            });
        };
        
        // Verifica elementos visíveis no carregamento
        checkVisibility();
        
        // Adiciona listener para scroll
        window.addEventListener('scroll', checkVisibility);
    }

    // Animação das nuvens
    function initClouds() {
        const cloudBg = document.querySelector('.cloud-bg');
        if (!cloudBg) return;
        
        // Configurações das nuvens
        const cloudSettings = [
            { size: 200, top: 15, duration: 60, delay: 0, opacity: 0.6 },
            { size: 150, top: 40, duration: 50, delay: 10, opacity: 0.5 },
            { size: 180, top: 70, duration: 70, delay: 5, opacity: 0.4 },
            { size: 120, top: 30, duration: 55, delay: 15, opacity: 0.5 }
        ];
        
        // Cria as nuvens
        cloudSettings.forEach((config, index) => {
            const cloud = document.createElement('div');
            cloud.className = `cloud cloud-${index + 1}`;
            
            Object.assign(cloud.style, {
                width: `${config.size}px`,
                height: `${config.size * 0.3}px`,
                top: `${config.top}%`,
                left: `-${config.size}px`,
                animationDuration: `${config.duration}s`,
                animationDelay: `${config.delay}s`,
                opacity: config.opacity
            });
            
            // Cria partes da nuvem
            const createCloudPart = (width, height, top, left) => {
                const part = document.createElement('div');
                Object.assign(part.style, {
                    width: `${width}px`,
                    height: `${height}px`,
                    top: `${top}px`,
                    left: `${left}px`
                });
                return part;
            };
            
            cloud.appendChild(createCloudPart(
                config.size * 0.4, 
                config.size * 0.4, 
                -config.size * 0.15, 
                config.size * 0.15
            ));
            
            cloud.appendChild(createCloudPart(
                config.size * 0.3, 
                config.size * 0.3, 
                -config.size * 0.1, 
                config.size * 0.5
            ));
            
            cloudBg.appendChild(cloud);
            
            // Adiciona movimento vertical aleatório
            const duration = Math.random() * 10 + 10;
            cloud.style.animation = `
                float ${config.duration}s linear infinite,
                floatY ${duration}s ease-in-out infinite
            `;
        });
        
        // Adiciona keyframes para animação vertical
        if (!document.getElementById('floatY-animation')) {
            const style = document.createElement('style');
            style.id = 'floatY-animation';
            style.textContent = `
                @keyframes floatY {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Controle das abas de KPIs - Versão Corrigida
function setupKpiTabs() {
    const tabs = document.querySelectorAll('.kpi-tab');
    const contents = document.querySelectorAll('.kpi-content');
    
    if (tabs.length === 0 || contents.length === 0) return;
    
    function activateTab(tabElement) {
        // Remove a classe 'active' de todas as tabs
        tabs.forEach(tab => tab.classList.remove('active'));
        
        // Esconde todos os conteúdos
        contents.forEach(content => {
            content.style.display = 'none';
        });
        
        // Ativa a tab clicada
        tabElement.classList.add('active');
        
        // Obtém o ID do conteúdo a ser mostrado
        const tabId = tabElement.getAttribute('data-tab');
        const content = document.getElementById(tabId);
        
        if (content) {
            content.style.display = 'block';
        }
    }
    
    // Adiciona event listeners para as abas
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            activateTab(this);
        });
    });
    
    // Ativa a primeira aba por padrão
    const firstTab = document.querySelector('.kpi-tab.active') || tabs[0];
    if (firstTab) {
        activateTab(firstTab);
    }
}

    // Simulação de dados
    function simulateSustainabilityData() {
        console.log("Dados de sustentabilidade carregados");
    }

    // Inicialização de todas as funcionalidades
    function init() {
        setupMobileMenu();
        setupSmoothScrolling();
        setupNavbarScrollEffect();
        setupScrollAnimations();
        initClouds();
        setupKpiTabs();
        simulateSustainabilityData();
    }

    // Iniciar o aplicativo
    init();
    // Animação dos elementos de carona
document.addEventListener('DOMContentLoaded', function() {
  // Criar mais carros animados
  function createFloatingCar() {
    const car = document.createElement('div');
    car.className = 'floating-car';
    const carTypes = ['🚗', '🚙', '🚕', '🚌'];
    car.textContent = carTypes[Math.floor(Math.random() * carTypes.length)];
    car.style.left = '-100px';
    car.style.top = Math.random() * 100 + '%';
    car.style.animationDuration = (Math.random() * 20 + 15) + 's';
    car.style.animationDelay = (Math.random() * 10) + 's';
    car.style.opacity = Math.random() * 0.5 + 0.3;
    document.querySelector('.road-theme-elements').appendChild(car);
  }
  
  // Criar 5 carros flutuantes
  for (let i = 0; i < 5; i++) {
    createFloatingCar();
  }
  
  // Efeito hover para ícones
  document.querySelectorAll('.feature-card i').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.2) rotate(10deg)';
    });
    icon.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) rotate(0)';
    });
  });
});
});