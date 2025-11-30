document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Variáveis para elementos do DOM
    const menuToggle = document.getElementById('menuToggle');
    const menuList = document.getElementById('menuList');
    
    // Verifica se os elementos existem
    if (menuToggle && menuList) {
        
        // 2. Função de alternância usando a classe 'is-active'
        function toggleMenu() {
            // Alterna a classe 'is-active' no BOTÃO (para animação X)
            menuToggle.classList.toggle('is-active'); 
            
            // Alterna a classe 'is-active' na LISTA (para abrir/fechar com transição)
            // Isso aciona a regra CSS: .menu-list-hidden.is-active
            menuList.classList.toggle('is-active');
            
            // Opcional: Alterna a classe de sombra do Tailwind
            menuList.classList.toggle('shadow-lg');
        }

        // 3. Adiciona o listener de clique no botão hambúrguer
        menuToggle.addEventListener('click', toggleMenu);

        // 4. Adiciona listener para fechar o menu ao clicar em qualquer link
        const navLinks = menuList.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Remove as classes 'is-active' para fechar
                menuList.classList.remove('is-active');
                menuToggle.classList.remove('is-active');
            });
        });
    }
});
document.getElementById("menuToggle").addEventListener("click", function () {
    let menu = document.getElementById("menuList");
    menu.classList.toggle("hidden");
});
