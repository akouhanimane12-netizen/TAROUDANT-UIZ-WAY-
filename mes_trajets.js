//  Gestion des trajets pour le conducteur


// Stocke l'identifiant de conducteur connecté 
var currentUserId = null;

// Stocke la liste complète des trajets du conducteur 
var tousLesTrajets = [];

// ici Initialise la page et charge les trajets

document.addEventListener('DOMContentLoaded', function() {
    currentUserId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    
    if (!currentUserId) {
        window.location.href = '../index.php';
        return;
    }
    
    loadTrajets();
    
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            sessionStorage.clear();
            localStorage.clear();
            window.location.href = '../index.php';
        });
    }
});

//  CHARGER LES TRAJETS on va appeller l'API pour récupérer tous les trajets du conducteur

function loadTrajets() {
    var container = document.getElementById('trajetsContainer');
    if (!container) return;
    
    container.innerHTML = '<div class="loading-state">Chargement...</div>';
    
    fetch('../api/mes_trajets.php?conducteur_id=' + currentUserId)
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Erreur HTTP : " + response.status);
        }
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success' && result.data && result.data.length > 0) {
            tousLesTrajets = result.data;
            updateStats(result.data);
            afficherTableauAvecPassagers(result.data);
            afficherGraphiqueReservations(result.data);
        } else {
            container.innerHTML = '<div class="empty-state">Aucun trajet publie</div>';
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement trajets:', error);
        container.innerHTML = '<div class="empty-state">Erreur de chargement</div>';
    });
}

// ============================================
// 3. METTRE À JOUR LES STATISTIQUES Calcule et affiche les statistiques du conducteur
//  variable trajets : contient Liste des trajets

function updateStats(trajets) {
    var totalTrajets = trajets.length;
    var trajetsActifs = 0;
    var totalReservations = 0;
    
    for (var i = 0; i < trajets.length; i++) {
        if (trajets[i].statut === 'actif') {
            trajetsActifs++;
        }
        totalReservations = totalReservations + (parseInt(trajets[i].reservations_count) || 0);
    }
    
    var totalTrajetsEl = document.getElementById('totalTrajets');
    var totalReservationsEl = document.getElementById('totalReservations');
    var trajetsActifsEl = document.getElementById('trajetsActifs');
    
    if (totalTrajetsEl) totalTrajetsEl.textContent = totalTrajets;
    if (totalReservationsEl) totalReservationsEl.textContent = totalReservations;
    if (trajetsActifsEl) trajetsActifsEl.textContent = trajetsActifs;
}


// Affiche la liste des trajets avec les passagers

function afficherTableauAvecPassagers(trajets) {
    var container = document.getElementById('trajetsContainer');
    var promises = [];
    
    // Crée une promesse pour chaque trajet (récupération des passagers)
    for (var i = 0; i < trajets.length; i++) {
        var promise = fetch('../api/reservations_trajet.php?trajet_id=' + trajets[i].id)
            .then(function(response) {
                return response.json();
            });
        promises.push(promise);
    }
    
    Promise.all(promises)
    .then(function(resultats) {
        var html = '<div class="table-responsive">';
        html += '<table class="trajets-table">';
        html += '<thead>';
        html += '<tr>';
        html += '<th>Trajet</th>';
        html += '<th>Passager</th>';
        html += '<th>Message</th>';
        html += '<th>Evaluer</th>';
        html += '<th>Reservations</th>';
        html += '<th>Statut</th>';
        html += '<th>Details</th>';
        html += '</tr>';
        html += '</thead>';
        html += '<tbody>';
        
        for (var i = 0; i < trajets.length; i++) {
            var t = trajets[i];
            var passagers = resultats[i].data || [];
            var reservationsCount = t.reservations_count || 0;
            
            // Détermine la classe CSS du statut
            var statutClass = '';
            var statutText = '';
            if (t.statut === 'actif') {
                statutClass = 'status-actif';
                statutText = 'Actif';
            } else if (t.statut === 'termine') {
                statutClass = 'status-termine';
                statutText = 'Termine';
            } else {
                statutClass = 'status-annule';
                statutText = 'Annule';
            }
            
            // Si des passagers existent
            if (passagers.length > 0) {
                for (var j = 0; j < passagers.length; j++) {
                    var p = passagers[j];
                    var passagerId = p.passager_id;
                    
                    html += '<tr>';
                    html += '<td><strong>' + escapeHtml(t.depart) + '</strong> → <strong>' + escapeHtml(t.arrivee) + '</strong>' + '</td>';
                    html += '<td>' + escapeHtml(p.prenom) + ' ' + escapeHtml(p.nom) + '</td>';
                    html += '<td>';
                    html += '<button class="btn-message" onclick="ouvrirMessagerie(' + t.id + ', ' + passagerId + ', \'' + escapeHtml(p.prenom) + ' ' + escapeHtml(p.nom) + '\', \'' + escapeHtml(t.depart) + ' → ' + escapeHtml(t.arrivee) + '\')">Message</button>';
                    html += '</td>';
                    html += '<td>';
                    html += '<button class="btn-evaluer" onclick="ouvrirEvaluerPassager(' + t.id + ', ' + passagerId + ', \'' + escapeHtml(p.prenom) + ' ' + escapeHtml(p.nom) + '\')">Evaluer</button>';
                    html += '</td>';
                    html += '<td><span class="prix-badge">' + reservationsCount + ' reservation(s)</span>' + '</td>';
                    html += '<td><span class="' + statutClass + '">' + statutText + '</span>' + '</td>';
                    html += '<td>';
                    html += '<button class="btn-details" onclick="showTrajetDetails(' + t.id + ')">Details</button>';
                    html += '</td>';
                    html += '</tr>';
                }
            } else {
                // Aucun passager pour ce trajet
                html += '<tr class="row-empty">';
                html += '<td><strong>' + escapeHtml(t.depart) + '</strong> → <strong>' + escapeHtml(t.arrivee) + '</strong>' + '</td>';
                html += '<td class="empty-reservation">Aucune reservation' + '</td>';
                html += '<td><button class="btn-message-disabled" disabled>Message</button>' + '</td>';
                html += '<td><button class="btn-evaluer-disabled" disabled>Evaluer</button>' + '</td>';
                html += '<td><span class="prix-badge">0 reservation</span>' + '</td>';
                html += '<td><span class="' + statutClass + '">' + statutText + '</span>' + '</td>';
                html += '<td><button class="btn-details" onclick="showTrajetDetails(' + t.id + ')">Details</button>' + '</td>';
                html += '</tr>';
            }
        }
        
        html += '</tbody>';
        html += '</table>';
        html += '</div>';
        
        container.innerHTML = html;
    })
    .catch(function(error) {
        console.error('Erreur chargement reservations:', error);
        container.innerHTML = '<div class="empty-state">Erreur de chargement des reservations</div>';
    });
}




//  OUVRIR LA MESSAGERIE
//  Redirige le conducteur  vers la messagerie avec le passager convenable

function ouvrirMessagerie(trajetId, passagerId, passagerNom, trajetInfo) {
    if (!passagerId || passagerId === 'undefined') {
        alert('Erreur: ID du passager invalide');
        return;
    }
    window.location.href = 'messagerie_conducteur.php?trajet_id=' + trajetId + '&user_id=' + passagerId + '&nom=' + encodeURIComponent(passagerNom) + '&trajet=' + encodeURIComponent(trajetInfo);
}


//  AFFICHER LES DÉTAILS D'UN TRAJET
//   Redirige vers la page des détails et trajetId : ID du trajet

function showTrajetDetails(trajetId) {
    window.location.href = 'details_trajet.php?id=' + trajetId;
}

// ÉVALUER UN PASSAGER
// RoLE : Ouvre une prompt pour noter le passager

function ouvrirEvaluerPassager(trajetId, passagerId, passagerNom) {
    if (!passagerId || passagerId === 'undefined' || passagerId == 0) {
        alert('Erreur: ID du passager invalide');
        return;
    }
    
    if (!trajetId || trajetId === 'undefined' || trajetId == 0) {
        alert('Erreur: ID du trajet invalide');
        return;
    }
    
    var messageNote = "Note (1 a 5) pour " + passagerNom + " :\n1 = Mauvais | 2 = Moyen | 3 = Bien | 4 = Tres bien | 5 = Excellent";
    var note = prompt(messageNote, "5");
    
    if (note && note >= 1 && note <= 5) {
        var commentaire = prompt("Votre commentaire (optionnel) :");
        
        var url = '../api/evaluer_passager.php?passager_id=' + passagerId + '&trajet_id=' + trajetId + '&note=' + note + '&commentaire=' + encodeURIComponent(commentaire || '');
        
        fetch(url, {
            method: 'GET'
        })
        .then(function(response) {
            return response.text();
        })
        .then(function(text) {
            try {
                var result = JSON.parse(text);
                alert(result.message);
                if (result.status === 'success') {
                    location.reload();
                }
            } catch(e) {
                console.error('Reponse JSON invalide:', text);
                alert('Erreur serveur');
            }
        })
        .catch(function(error) {
            console.error('Erreur evaluation:', error);
            alert('Erreur lors de l evaluation');
        });
    } else if (note) {
        alert('Note invalide. Entrez un nombre entre 1 et 5.');
    }
}


// 9. ÉCHAPPER LES CARACTÈRES HTML pour eviter les attaques

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}