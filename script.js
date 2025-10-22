document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidade das abas na página de trabalhos
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove a classe active de todos os botões e conteúdos
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Adiciona a classe active ao botão clicado
                button.classList.add('active');
                
                // Mostra o conteúdo correspondente
                const tabId = button.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
    
    // Mostrar menu lateral direito na página de trabalhos
    const showRightSidebar = () => {
        const rightSidebar = document.getElementById('trabalhos-menu');
        if (rightSidebar) {
            rightSidebar.style.display = 'block';
        }
    };
    
    // Verificar se estamos na página de trabalhos
    if (window.location.href.includes('trabalhos.html')) {
        showRightSidebar();
    }
    
    // Atualizar a data atual
    const updateCurrentDate = () => {
        const currentDateElement = document.getElementById('current-date');
        if (currentDateElement) {
            const now = new Date();
            const options = { weekday: 'long', day: 'numeric', month: 'long' };
            const formattedDate = now.toLocaleDateString('pt-BR', options);
            currentDateElement.textContent = formattedDate;
        }
    };
    
    updateCurrentDate();
});