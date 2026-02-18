// Messages amusants pour le bouton Non
var messages = [
    "Non 😢",
    "Tu es sûre ? 🥺",
    "Réfléchis... 💭",
    "S'il te plaît ! 🙏",
    "Allez... 💕",
    "Je t'en prie ! 😭",
    "Juste un oui ? 🥹",
    "Pretty please ? 🌹",
    "💔",
    "Dis oui ! 💖"
];

// Déplacer le bouton Non à une position aléatoire dans le container
function deplacerBouton() {
    var btnNon = document.getElementById('btnNon');
    var container = document.querySelector('.container');
    if (!btnNon || !container) return;

    var containerRect = container.getBoundingClientRect();
    var btnW = btnNon.offsetWidth || 100;
    var btnH = btnNon.offsetHeight || 45;
    var pad = 10;

    var minX = pad;
    var maxX = containerRect.width - btnW - pad;
    var minY = pad;
    var maxY = containerRect.height - btnH - pad;

    if (maxX < minX) maxX = minX + 10;
    if (maxY < minY) maxY = minY + 10;

    var newX = Math.floor(Math.random() * (maxX - minX)) + minX;
    var newY = Math.floor(Math.random() * (maxY - minY)) + minY;

    // Position absolute dans le container
    btnNon.style.position = 'absolute';
    btnNon.style.left = newX + 'px';
    btnNon.style.top = newY + 'px';

    // Changer le texte
    btnNon.textContent = messages[Math.floor(Math.random() * messages.length)];
}

// Au chargement de la page
window.onload = function() {
    var btnOui = document.getElementById('btnOui');
    var btnNon = document.getElementById('btnNon');
    var container = document.querySelector('.container');

    // Le container doit être en position relative pour que absolute marche
    if (container) {
        container.style.position = 'relative';
        container.style.overflow = 'hidden';
        container.style.minHeight = '350px';
    }

    // Bouton OUI -> page accepter
    if (btnOui) {
        btnOui.onclick = function() {
            window.location.href = 'accepter.html';
        };
    }

    // Bouton NON -> fuir
    if (btnNon) {
        // z-index élevé pour être au dessus
        btnNon.style.zIndex = '9999';

        // ===== SOURIS (PC) =====
        btnNon.onmouseenter = function() {
            deplacerBouton();
        };

        // ===== TACTILE (MOBILE) =====
        // On écoute tous les touchers sur le document entier
        document.addEventListener('touchstart', function(e) {
            var touch = e.touches[0];
            if (!touch) return;

            var touchX = touch.clientX;
            var touchY = touch.clientY;

            // Position du bouton Non
            var rect = btnNon.getBoundingClientRect();

            // Zone élargie autour du bouton (40px de plus de chaque côté)
            var zone = 40;
            var nearBtn = (
                touchX >= rect.left - zone &&
                touchX <= rect.right + zone &&
                touchY >= rect.top - zone &&
                touchY <= rect.bottom + zone
            );

            if (nearBtn) {
                e.preventDefault();
                deplacerBouton();
            }
        }, { passive: false });

        // Empêcher le click sur Non (au cas où)
        btnNon.onclick = function(e) {
            e.preventDefault();
            deplacerBouton();
            return false;
        };
    }
};