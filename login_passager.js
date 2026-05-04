


// 1. CHARGEMENT DE LA PAGEet  Initialise le formulaire de connexion passager

document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginPassagerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            // Empêche l'envoi traditionnel du formulaire
            e.preventDefault();
            
            // Récupère les valeurs saisies par l'utilisateur
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            
            // Prépare les données à envoyer à l'API
            var formData = new FormData();
            formData.append('email', email);
            formData.append('password', password);
            formData.append('role', 'passager');
            
     
            fetch('../api/login.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                if (result.status === 'success') {
                    // Stocke les informations 
                    sessionStorage.setItem('user_id', result.user_id);
                    sessionStorage.setItem('user_nom', result.user_nom);
                    sessionStorage.setItem('user_role', result.user_role);
                    
                    // Stocke également dans localStorage 
                    localStorage.setItem('user_id', result.user_id);
                    localStorage.setItem('user_nom', result.user_nom);
                    localStorage.setItem('user_role', result.user_role);
                    
                    // Redirige vers l'accueil passager
                    window.location.href = 'accueil_passager.php';
                } else {
                    alert('Erreur: ' + result.message);
                }
            })
            .catch(function(error) {
                console.error('Erreur connexion:', error);
                alert('Erreur de connexion au serveur');
            });
        });
    }
});