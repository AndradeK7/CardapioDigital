// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Seleciona os elementos necessários
    const toggleButton = document.getElementById('toggleMenu');
    const menuContainer = document.getElementById('menu');
    
    // Variável para controlar o estado do menu
    let isMenuVisible = false;
    
    // Função para alternar a visibilidade do menu
    function toggleMenu() {
        if (isMenuVisible) {
            // Esconder o menu
            menuContainer.classList.add('hidden');
            toggleButton.textContent = 'Mostrar Cardápio';
            isMenuVisible = false;
            
            // Adiciona uma animação suave ao esconder
            menuContainer.style.opacity = '0';
            menuContainer.style.transform = 'translateY(-20px)';
            
            // Scroll suave para o topo da página
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            // Mostrar o menu
            menuContainer.classList.remove('hidden');
            toggleButton.textContent = 'Esconder Cardápio';
            isMenuVisible = true;
            
            // Adiciona uma animação suave ao mostrar
            setTimeout(() => {
                menuContainer.style.opacity = '1';
                menuContainer.style.transform = 'translateY(0)';
            }, 50);
            
            // Scroll suave para o menu após um pequeno delay
            setTimeout(() => {
                menuContainer.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }, 300);
        }
    }
    
    // Adiciona o event listener ao botão
    toggleButton.addEventListener('click', toggleMenu);
    
    // Adiciona efeitos de hover aos itens do menu
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        // Efeito de entrada suave para cada item
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        // Observador para animar os itens quando entrarem na viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1
        });
        
        observer.observe(item);
        
        // Adiciona efeito de clique nos cards
        item.addEventListener('click', function() {
            // Efeito visual de seleção
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Adiciona efeito de parallax suave no scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('header');
        
        // Efeito parallax no header
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Adiciona suporte para teclas do teclado
    document.addEventListener('keydown', function(event) {
        // Tecla Escape para esconder o menu
        if (event.key === 'Escape' && isMenuVisible) {
            toggleMenu();
        }
        
        // Tecla Enter ou Espaço no botão para ativar
        if ((event.key === 'Enter' || event.key === ' ') && 
            document.activeElement === toggleButton) {
            event.preventDefault();
            toggleMenu();
        }
    });
    
    // Função para adicionar animação aos preços
    function animatePrices() {
        const prices = document.querySelectorAll('.price');
        
        prices.forEach((price, index) => {
            setTimeout(() => {
                price.style.animation = 'pulse 0.6s ease';
            }, index * 100);
        });
    }
    
    // Adiciona animação CSS para o pulse
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
    
    // Anima os preços quando o menu for mostrado
    const originalToggleMenu = toggleMenu;
    toggleMenu = function() {
        originalToggleMenu();
        if (isMenuVisible) {
            setTimeout(animatePrices, 500);
        }
    };
    
    // Adiciona feedback visual para acessibilidade
    toggleButton.addEventListener('focus', function() {
        this.style.outline = '3px solid rgba(231, 76, 60, 0.5)';
        this.style.outlineOffset = '2px';
    });
    
    toggleButton.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
    
    console.log('Cardápio digital carregado com sucesso! 🍽️');
});
