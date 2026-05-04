
// RÔLE : Gestion des réservations pour le passager


// Variable pour l'ID de l'utilisateur
var currentUserId = null;

//CHARGEMENT DE LA PAGE

document.addEventListener('DOMContentLoaded', function() {
    currentUserId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    
    if (!currentUserId) {
        window.location.href = '../index.php';
        return;
    }
    
    sessionStorage.setItem("user_id", currentUserId);
    loadReservations();
    
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.clear();
            localStorage.clear();
            window.location.href = "../index.php";
        });
    }
});


// 2. CHARGEMENT DES RÉSERVATIONS: Appelle l'API et affiche les réservations

function loadReservations() {
    var container = document.getElementById('reservationsContainer');
    if (!container) return;
    
    container.innerHTML = '<div class="loading-state"><i class="fas fa-spinner fa-spin"></i> Chargement...</div>';
    
    fetch('../api/mes_reservations.php?user_id=' + currentUserId)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success' && result.data && result.data.length > 0) {
            afficherReservations(result.data);
        } else {
            container.innerHTML = '<div class="empty-state"><p>Aucune réservation trouvée. <a href="accueil_passager.php">Rechercher un trajet</a></p></div>';
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement:', error);
        container.innerHTML = '<div class="empty-state"><p>Erreur de chargement. <button onclick="loadReservations()">Réessayer</button></p></div>';
    });
}


// Construit le tableau  des réservations  et AFFICHAGE DES RÉSERVATIONS

function afficherReservations(reservations) {
    var container = document.getElementById('reservationsContainer');
    
    var html = '<div class="table-container">';
    html += '<table class="reservations-table">';
    html += '<thead>';
    html += '<tr>';
    html += '<th>Trajet</th>';
    html += '<th>Date & Heure</th>';
    html += '<th>Conducteur</th>';
    html += '<th>Téléphone</th>';
    html += '<th>Prix</th>';
    html += '<th>Statut</th>';
    html += '<th>Évaluer</th>';
    html += '<th>Message</th>';
    html += '<th>WhatsApp</th>';
    html += '</tr>';
    html += '</thead>';
    html += '<tbody>';
    
    for (var i = 0; i < reservations.length; i++) {
        var r = reservations[i];
        var trajetInfo = r.depart + ' → ' + r.arrivee + ' du ' + r.date_depart + ' à ' + r.heure_depart;
        var dejaNote = (r.deja_note == 1);
        
        html += '<tr>';
        html += '<td><strong>' + escapeHtml(r.depart) + '</strong> → <strong>' + escapeHtml(r.arrivee) + '</strong></td>';
        html += '<td>' + r.date_depart + ' à ' + r.heure_depart + '</td>';
        html += '<td>' + escapeHtml(r.prenom) + ' ' + escapeHtml(r.nom) + '</td>';
        html += '<td>' + (r.telephone ? r.telephone : 'Non renseigné') + '</td>';
        html += '<td><span class="prix-badge">' + r.prix + ' DH</span></td>';
        html += '<td class="status-' + r.statut_reservation + '">' + (r.statut_reservation === 'confirmee' ? 'Confirmée' : r.statut_reservation) + '</td>';
        
        // Colonne Évaluer
        html += '<td>';
        if (!dejaNote) {
            html += '<button class="btn-evaluer" onclick="ouvrirEvaluation(' + r.trajet_id + ', ' + r.conducteur_id + ', \'' + escapeHtml(r.prenom) + ' ' + escapeHtml(r.nom) + '\')">⭐ Noter</button>';
        } else {
            html += '<span class="deja-note">✓ Déjà évalué</span>';
        }
        html += '</td>';
        
        // Colonne Message
        html += '<td>';
        html += '<button class="btn-message" onclick="ouvrirMessageriePassager(' + r.trajet_id + ', ' + r.conducteur_id + ', \'' + escapeHtml(r.prenom) + ' ' + escapeHtml(r.nom) + '\', \'' + escapeHtml(trajetInfo) + '\')">💬 Message</button>';
        html += '</td>';
        
        // Colonne WhatsApp
        html += '<td>';
        if (r.telephone) {
            var tel = r.telephone.toString();
            if (tel.startsWith('0')) {
                tel = '212' + tel.substring(1);
            }
            html += '<a href="https://wa.me/' + tel + '" target="_blank" class="btn-whatsapp"><i class="fab fa-whatsapp"></i> WhatsApp</a>';
        } else {
            html += '<span class="non-disponible">Non disponible</span>';
        }
        html += '</td>';
        
        html += '</tr>';
    }
    
    html += '</tbody>';
    html += '</table>';
    html += '</div>';
    
    container.innerHTML = html;
}


//ÉVALUATION D'UN CONDUCTEUR Ouvre une prompt pour noter le conducteur

function ouvrirEvaluation(trajetId, conducteurId, conducteurNom) {
    if (!conducteurId || conducteurId === 'undefined') {
        alert('Erreur: ID du conducteur invalide');
        return;
    }
    
    var note = prompt("Note (1 à 5) pour " + conducteurNom + " :\n1 = Mauvais | 2 = Moyen | 3 = Bien | 4 = Très bien | 5 = Excellent", "5");
    
    if (note && note >= 1 && note <= 5) {
        var commentaire = prompt("Votre commentaire (optionnel) :");
        
        var formData = new FormData();
        formData.append('conducteur_id', conducteurId);
        formData.append('trajet_id', trajetId);
        formData.append('note', note);
        formData.append('commentaire', commentaire || '');
        
        fetch('../api/evaluer_conducteur.php', {
            method: 'POST',
            body: formData
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(result) {
            alert(result.message);
            if (result.status === 'success') {
                location.reload();
            }
        })
        .catch(function(error) {
            console.error('Erreur évaluation:', error);
            alert("Erreur lors de l'évaluation");
        });
    } else if (note) {
        alert("Note invalide. Entrez un nombre entre 1 et 5.");
    }
}

// OUVERTURE DE LA MESSAGERIE et Redirige vers la messagerie du passager

function ouvrirMessageriePassager(trajetId, conducteurId, conducteurNom, trajetInfo) {
    if (!conducteurId || conducteurId === 'undefined') {
        alert('Erreur: ID du conducteur invalide');
        return;
    }
    window.location.href = 'messagerie_passager.php?trajet_id=' + trajetId + '&user_id=' + conducteurId + '&nom=' + encodeURIComponent(conducteurNom) + '&trajet=' + encodeURIComponent(trajetInfo);
}


//  ÉCHAPPER LES CARACTÈRES HTML

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

