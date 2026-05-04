
// Afficher les détails d'un trajet spécifique


document.addEventListener('DOMContentLoaded', function() {
    var urlParams = new URLSearchParams(window.location.search);
    var trajetId = urlParams.get('id');
    
    if (!trajetId) {
        var detailsDiv = document.getElementById('details');
        if (detailsDiv) {
            detailsDiv.innerHTML = '<div class="error-msg">Aucun trajet spécifié</div>';
        }
        return;
    }
    
    chargerDetails(trajetId);
    
    var btnRetour = document.getElementById('btnRetour');
    if (btnRetour) {
        btnRetour.addEventListener('click', function() {
            window.location.href = 'mes_trajets.php';
        });
    }
});


// Appelle l'API pour récupérer les informations du trajet

function chargerDetails(trajetId) {
    var container = document.getElementById('details');
    if (!container) return;
    
    container.innerHTML = '<div class="loading">Chargement...</div>';
    
    fetch('../api/trajet_details.php?id=' + trajetId)
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success' && result.trajet) {
            afficherDetails(result.trajet);
        } else {
            container.innerHTML = '<div class="error-msg">Trajet non trouvé</div>';
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement détails:', error);
        container.innerHTML = '<div class="error-msg">Erreur de connexion au serveur</div>';
    });
}


// Affiche les détails d'un trajet
// trajet est un objet contient tous les inforamtion de un trajet
function afficherDetails(trajet) {
    var container = document.getElementById('details');
    if (!container) return;
    // status pour connaitre si le trajet est disponible ou il et annuler ou termine 
    var statutText = '';
    if (trajet.statut === 'actif') {
        statutText = 'Actif';
    } else if (trajet.statut === 'termine') {
        statutText = 'Terminé';
    } else {
        statutText = 'Annulé';
    }
    // recuperer les donnes pour affiiche la formule qui contient tous les informations
    var html = '<div class="details-info">';
    html += '<p><strong>Depart :</strong> ' + escapeHtml(String(trajet.depart)) + '</p>';
    html += '<p><strong>Arrivee :</strong> ' + escapeHtml(String(trajet.arrivee)) + '</p>';
    html += '<p><strong>Date :</strong> ' + escapeHtml(String(trajet.date_depart)) + '</p>';
    html += '<p><strong>Heure :</strong> ' + escapeHtml(String(trajet.heure_depart)) + '</p>';
    html += '<p><strong>Places disponibles :</strong> ' + escapeHtml(String(trajet.places_disponibles)) + '</p>';
    html += '<p><strong>Prix :</strong> ' + escapeHtml(String(trajet.prix)) + ' DH</p>';
    html += '<p><strong>Statut :</strong> ' + escapeHtml(statutText) + '</p>';
    html += '</div>';
    
    container.innerHTML = html;
}


// Échappe les caractères HTML 

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    if (typeof str !== 'string') {
        str = String(str);
    }
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}