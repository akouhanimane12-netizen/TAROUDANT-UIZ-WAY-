

// Dashboard conducteur avec statistiques et graphiques



// VÉRIFICATION DU RÔLE - ACCÈS CONDUCTEUR

var role = sessionStorage.getItem('user_role');
if (role !== 'conducteur') {
    window.location.href = 'Formulaire_Connexion_conducteur.php';
}

// CHARGEMENT DE LA PAGE

document.addEventListener('DOMContentLoaded', function() {
    var userId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    var userNom = sessionStorage.getItem('user_nom') || localStorage.getItem('user_nom');
    var userRole = sessionStorage.getItem('user_role') || localStorage.getItem('user_role');

    // Vérifie que l'utilisateur est connecté en tant que conducteur
    if (!userId || userRole !== 'conducteur') {
        alert("Vous n'êtes pas connecté en tant que conducteur. Redirection...");
        window.location.href = 'Formulaire_Connexion_conducteur.php';
        return;
    }

    // Affiche le nom du conducteur
    var nomConducteur = document.getElementById('nomConducteur');
    if (nomConducteur && userNom) {
        nomConducteur.textContent = 'Bienvenue, ' + userNom;
    }

    // Charge les statistiques et graphiques
    chargerStatsConducteur();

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

    // Formulaire de publication de trajet
    var publishForm = document.getElementById('publishForm');
    if (publishForm) {
        publishForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var formData = new FormData();
            formData.append('conducteur_id', userId);
            formData.append('depart', document.getElementById('depart').value);
            formData.append('arrivee', document.getElementById('arrivee').value);
            formData.append('date_depart', document.getElementById('date_depart').value);
            formData.append('heure_depart', document.getElementById('heure_depart').value);
            formData.append('places_disponibles', document.getElementById('places_disponibles').value);
            formData.append('prix', document.getElementById('prix').value);

            var messageDiv = document.getElementById('message');

            fetch('../api/publier_trajet.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                if (result.status === 'success') {
                    messageDiv.innerHTML = '<div class="success-msg"> Trajet publié avec succès !</div>';
                    publishForm.reset();
                    setTimeout(function() {
                        messageDiv.innerHTML = '';
                        chargerStatsConducteur(); 
                    }, 3000);
                } else {
                    messageDiv.innerHTML = '<div class="error-msg"> ' + result.message + '</div>';
                }
            })
            .catch(function(error) {
                console.error('Erreur:', error);
                messageDiv.innerHTML = '<div class="error-msg"> Erreur de connexion</div>';
            });
        });
    }
});


// STATISTIQUES ET GRAPHIQUES (Chart.js) Charge les trajets et affiche un graphique

function chargerStatsConducteur() {
    var userId = sessionStorage.getItem('user_id');
    
    if (!userId) {
        console.error('Utilisateur non identifié');
        return;
    }
    
    fetch('../api/mes_trajets.php?conducteur_id=' + userId)
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.status === 'success') {
                var trajets = data.data;
                var totalTrajets = trajets.length;
                var totalPassagers = 0;
                var labels = [];
                var reservationsData = [];
                
                // Parcours des trajets pour calculer les statistiques
                for (var i = 0; i < trajets.length; i++) {
                    totalPassagers = totalPassagers + (parseInt(trajets[i].reservations_count) || 0);
                    labels.push(trajets[i].depart + ' → ' + trajets[i].arrivee);
                    reservationsData.push(trajets[i].reservations_count);
                }
                
                // Mise à jour des cartes statistiques
                var statTrajets = document.getElementById('statTrajets');
                var statPassagers = document.getElementById('statPassagers');
                var statNote = document.getElementById('statNote');
                
                if (statTrajets) statTrajets.innerText = totalTrajets;
                if (statPassagers) statPassagers.innerText = totalPassagers;
                if (statNote) statNote.innerText = '4.5';
                
                // Création du graphique Chart.js
                var canvas = document.getElementById('trajetsChart');
                if (canvas && trajets.length > 0) {
                    var ctx = canvas.getContext('2d');
                    
                    
                    if (window.trajetsChartInstance) {
                        window.trajetsChartInstance.destroy();
                    }
                    
                    // Crée un nouveau graphique à barres
                    window.trajetsChartInstance = new Chart(ctx, {
                        type: 'bar',
                        data: {
                            labels: labels,
                            datasets: [{
                                label: 'Nombre de réservations',
                                data: reservationsData,
                                backgroundColor: '#0d6efd',
                                borderColor: '#0a58ca',
                                borderWidth: 1,
                                borderRadius: 5
                            }]
                        },
                        options: {
                            responsive: true,
                            maintainAspectRatio: true,
                            plugins: {
                                legend: {
                                    position: 'top'
                                },
                                title: {
                                    display: true,
                                    text: 'Réservations par trajet'
                                }
                            }
                        }
                    });
                }
            }
        })
        .catch(function(error) {
            console.error('Erreur chargement statistiques:', error);
        });
}