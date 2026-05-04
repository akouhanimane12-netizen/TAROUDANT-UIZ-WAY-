
// RoLE : Rechercher et réserver des trajets (passager)



//CHARGEMENT DE LA PAGE et  Initialise le formulaire de recherche

document.addEventListener('DOMContentLoaded', function() {
    var searchForm = document.getElementById('searchForm');
    
    if (searchForm) {
        // Écouteur d'événement sur la soumission du formulaire
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();  

            // Récupère les valeurs saisies par l'utilisateur
            var depart = document.getElementById('depart').value.trim();
            var arrivee = document.getElementById('arrivee').value.trim();
            var date = document.getElementById('date_depart').value;

            // Construit les paramètres de la requête
            var params = new URLSearchParams();
            if (depart) params.append('depart', depart);
            if (arrivee) params.append('arrivee', arrivee);
            if (date) params.append('date_depart', date);

            var url = '../api/rechercher_trajets.php?' + params.toString();
            
            // Affiche un indicateur de chargement pendant la recherche
            var container = document.getElementById('resultats');
            container.innerHTML = '<div class="loading-spinner">🔍 Recherche en cours...</div>';
            
            // Appel à l'API pour rechercher les trajets
            fetch(url)
            .then(function(response) {
                return response.json();  
            })
            .then(function(result) {
                container.innerHTML = '';  

                
                if (result.status === 'success' && result.data && result.data.length > 0) {
                    // Parcourt chaque trajet et crée une carte
                    for (var i = 0; i < result.data.length; i++) {
                        var trajet = result.data[i];
                        var card = document.createElement('div');
                        card.className = 'trajet-card';
                        
                        // Structure HTML de la carte avec les informations du trajet
                        card.innerHTML = `
                            <div class="trajet-header">
                                <h4> ${trajet.depart} → ${trajet.arrivee}</h4>
                                <span class="prix-badge"> prix : ${trajet.prix} DH</span>
                            </div>
                            <div class="trajet-info">
                                <p> Date :  ${trajet.date_depart} à ${trajet.heure_depart}</p>
                                <p> Conducteur :  ${trajet.prenom} ${trajet.nom}</p>
                                <p> Téléphone : ${trajet.telephone || 'Non communiqué'}</p>
                                <p> Établissement : ${trajet.etablissement || 'ENSIASD / FPT'}</p>
                                <p> Places disponibles : <strong>${trajet.places_disponibles}</strong></p>
                            </div>
                            <button class="btn-reserver" onclick="reserverTrajet(${trajet.id})">
                                 Réserver cette place
                            </button>
                        `;
                        container.appendChild(card);  // Ajoute la carte au conteneur
                    }
                } else {
                    
                   container.innerHTML = '<div class="no-results"> Aucun trajet trouvé pour ces critères.<br>  Essayez de modifier votre recherche.</div>';
                }
            })
            .catch(function(err) {
                // Gestion des erreurs de connexion
                console.error('Erreur:', err);
                container.innerHTML = '<div class="error-message"> Erreur de connexion au serveur. Veuillez réessayer.</div>';
                alert("Erreur de connexion au serveur.");
            });
        });
    }
});


//  Envoie une demande de réservation à l'API


function reserverTrajet(trajet_id) {
    // Récupère l'ID du passager connecté
    var passager_id = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    
  
    if (!passager_id) {
        alert("Vous devez être connecté pour réserver.");
        window.location.href = "formulaire_connexion_passager.php";
        return;
    }


    if (!confirm("Confirmer la réservation de cette place ?")) return;

    // Prépare les donnees  a envoyer
    var formData = new FormData();
    formData.append('trajet_id', trajet_id);
    formData.append('passager_id', passager_id);

    // Appel  a l API pour ajouter la reservation
    fetch('../api/ajouter_reservation.php', {
        method: 'POST',
        body: formData
    })
    .then(function(response) {
        return response.json();  
    })
    .then(function(result) {
        if (result.status === 'success') {
            
            alert(result.message);
            // Recharge la recherche pour mettre à jour l'affichage des places disponible
            document.getElementById('searchForm').dispatchEvent(new Event('submit'));
        } else {
            // Réservation échouée
            alert("Erreur: " + result.message);
            // Si le trajet est complet pas de place disponiblerecharge la recherche
            if (result.message.indexOf("complet") !== -1 || result.message.indexOf("Plus de places") !== -1) {
                document.getElementById('searchForm').dispatchEvent(new Event('submit'));
            }
        }
    })
    .catch(function(err) {
        // Gestion des erreurs
        console.error('Erreur réservation:', err);
        alert("Erreur lors de la réservation.");
    });
}