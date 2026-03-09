/**
 * Lógica de Operação em Tempo Real
 */
const updateStoreStatus = () => {
    const indicator = document.getElementById('status-indicator');
    const now = new Date();
    const hour = now.getHours();
    
    // Supondo que a loja abra das 18h às 23h
    const isOpen = (hour >= 18 && hour < 23);

    if (isOpen) {
        indicator.style.color = "#25d366";
        indicator.innerHTML = `<span class="dot pulse" style="background: #25d366"></span> LOJA ABERTA (PEÇA AGORA)`;
    } else {
        indicator.style.color = "#ea1d2c";
        indicator.innerHTML = `<span class="dot" style="background: #ea1d2c"></span> LOJA FECHADA (ABRIMOS ÀS 18H)`;
    }
};

/**
 * Interação de Mouse Sênior
 */
const setupInteractions = () => {
    const cards = document.querySelectorAll('.channel-card');
    const panel = document.querySelector('.status-panel');

    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Efeito de brilho no painel ao focar nos contatos
            panel.style.boxShadow = "0 0 50px rgba(15, 92, 227, 0.2)";
            panel.style.borderColor = "var(--blue-light)";
        });

        card.addEventListener('mouseleave', () => {
            panel.style.boxShadow = "0 0 40px rgba(0, 34, 151, 0.1)";
            panel.style.borderColor = "var(--blue-dark)";
        });
    });
};

// Inicializa tudo quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    updateStoreStatus();
    setupInteractions();
});