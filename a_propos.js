

//  Gestion dynamique de la page À PROPOS selon le rôle de l'utilisateur (conducteur/passager)


// 1. CHARGEMENT DE LA PAGE 

document.addEventListener('DOMContentLoaded', function() {
    // Récupère le rôle depuis l'URL ou le sessionStorage
    var urlParams = new URLSearchParams(window.location.search);
    var role = urlParams.get('role') || sessionStorage.getItem('user_role') || 'passager';
    
    
    sessionStorage.setItem('user_role', role);
    
    // Configure la navigation et le message selon le rôle
    configureNavigation(role);
    configureMessage(role);
    afficherStatsReelles();  

    var btnRetour = document.getElementById('btnRetour');
    if (btnRetour) {
        btnRetour.addEventListener('click', function() {
            if (role === 'conducteur') {
                window.location.href = 'accueil_conducteur.php';
            } else {
                window.location.href = 'accueil_passager.php';
            }
        });
    }
});


// 2. CONFIGURATION DE LA NAVIGATION
//   Affiche les liens du menu selon le rôle


function configureNavigation(role) {
    var navUl = document.querySelector('#dynamicNav');
    if (!navUl) return;
    
    if (role === 'conducteur') {
        // Menu pour le conducteur
        navUl.innerHTML = 
            '<li><a href="accueil_conducteur.php">Accueil</a></li>' +
            '<li><a href="a_propos.php?role=conducteur" class="active">À propos</a></li>' +
            '<li><a href="mes_trajets.php">Mes trajets</a></li>' +
            '<li><a href="messagerie_conducteur.php">Messages</a></li>' +
            '<li><a href="#" id="logoutBtn">Déconnexion</a></li>';
    } else {
        // Menu pour le passager
        navUl.innerHTML = 
            '<li><a href="accueil_passager.php">Accueil</a></li>' +
            '<li><a href="a_propos.php?role=passager" class="active">À propos</a></li>' +
            '<li><a href="mes_reservations.php">Mes réservations</a></li>' +
            '<li><a href="messagerie_passager.php">Messages</a></li>' +
            '<li><a href="#" id="logoutBtn">Déconnexion</a></li>';
    }
    
    // Configuration du bouton de déconnexion
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();           
            sessionStorage.clear();        
            localStorage.clear();         
            window.location.href = '../index.php';  
        });
    }
}


// 3. CONFIGURATION DU MESSAGE D'ACCUEIL
// RÔLE : Affiche un message personnalisé selon le rôle  soit conducteur ou passager
 

function configureMessage(role) {
    var roleMessage = document.getElementById('roleMessage');
    if (roleMessage) {
        if (role === 'conducteur') {
            roleMessage.innerHTML = '<i class="fas fa-car"></i> Espace Conducteur - Partagez vos trajets avec les étudiants';
        } else {
            roleMessage.innerHTML = '<i class="fas fa-user-graduate"></i> Espace Passager - Trouvez votre covoiturage idéal';
        }
    }
}


// 4. AFFICHER LES STATISTIQUES RÉELLES
// RÔLE : Met à jour les chiffres depuis la base de données

function afficherStatsReelles() {
    // Récupérer les stats depuis le serveur via fetch API
    fetch('../api/stats_a_propos.php')
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.status === 'success') {
            var statEtudiants = document.getElementById('statEtudiants');
            var statTrajets = document.getElementById('statTrajets');
            var statSatisfaction = document.getElementById('statSatisfaction');
            
            if (statEtudiants) {
                statEtudiants.textContent = data.etudiants;
            }
            if (statTrajets) {
                statTrajets.textContent = data.trajets;
            }
            if (statSatisfaction) {
                statSatisfaction.textContent = data.satisfaction + '%';
            }
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement statistiques:', error);
    });
}