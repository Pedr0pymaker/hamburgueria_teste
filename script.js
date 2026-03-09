document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================
       1. LÓGICA DE REVELAÇÃO (EFEITO SUBIR AO ROLAR)
       ========================================================== */
    function reveal() {
        const reveals = document.querySelectorAll(".reveal");
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 100;

            if (elementTop < windowHeight - elementVisible) {
                element.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", reveal);
    reveal(); // Dispara uma vez ao carregar


    /* ==========================================================
       2. LÓGICA DO MENU DO CARDÁPIO (FILTROS)
       ========================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item-card');

    // Só executa se existirem botões de filtro na página (evita erros em outras abas)
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // 1. Remove classe 'active' de todos os botões e adiciona no clicado
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                // 2. Pega o valor do filtro (all, burger ou side)
                const filterValue = button.getAttribute('data-filter');

                // 3. Filtra os itens
                menuItems.forEach(item => {
                    const category = item.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        item.style.display = "block"; // Mostra
                        // Pequeno delay para reativar o efeito de subida
                        setTimeout(() => item.classList.add('active'), 10);
                    } else {
                        item.style.display = "none"; // Esconde
                        item.classList.remove('active');
                    }
                });
            });
        });
    }
});