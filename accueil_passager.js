

// 1. CHARGEMENT DE LA PAGE


document.addEventListener('DOMContentLoaded', function() {
    var userId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    var userNom = sessionStorage.getItem('user_nom') || localStorage.getItem('user_nom');
    
    // Vérifie que l'utilisateur est connecté
    if (!userId) {
        window.location.href = '../index.php';
        return;
    }
    
    // Affiche le nom du passager
    var nomPassager = document.getElementById('nomPassager');
    if (nomPassager && userNom) {
        nomPassager.textContent = 'Bienvenue, ' + userNom;
    }
    
   
    
    // Bouton de déconnexion
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.clear();
            localStorage.clear();
            window.location.href = '../index.php';
        });
    }
    
    // Bouton pour demander une course
    var demandeBtn = document.getElementById('demandeBtn');
    if (demandeBtn) {
        demandeBtn.addEventListener('click', function() {
            window.location.href = 'Formulaire_Demande_course.php';
        });
    }
});

