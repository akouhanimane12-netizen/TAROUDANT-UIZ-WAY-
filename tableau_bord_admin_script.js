// Chargement des statistiques et graphiques


var graphiqueInscriptions = null;
var graphiqueRoles = null;


// CHARGEMENT DE LA PAGE Initialise le dashboard et charge les données

document.addEventListener('DOMContentLoaded', function() {
    chargerStatistiques();
});



//  Appelle l'API pour récupérer toutes les statistiques

function chargerStatistiques() {
    fetch('../api/statistiques_admin.php')
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        if (data.status === 'success') {
            afficherCartes(data.stats);
            afficherGraphiques(data.stats);
            afficherTableaux(data.derniers_utilisateurs, data.derniers_trajets);
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement:', error);
        var zone = document.getElementById('zone-dashboard');
        if (zone) {
            zone.innerHTML = '<div class="alert alert-danger">Erreur de chargement des données</div>';
        }
    });
}

// AFFICHER LES CARTES STATISTIQUES: Construit les cartes avec les chiffres clés
//VARIAabes stats  est object contient tous  Les statistiques 

function afficherCartes(stats) {
    var zone = document.getElementById('zone-dashboard');
    if (!zone) return;
    
    var html = '';
    html += '<div class="row">';
    
    // Carte Utilisateurs
    html += '<div class="col-md-3 marge-bas-4">';
    html += '<div class="carte-statistique">';
    html += '<i class="fas fa-users fa-2x text-primary"></i>';
    html += '<h3>' + stats.total_users + '</h3>';
    html += '<p>Utilisateurs</p>';
    html += '<small>' + stats.total_conducteurs + ' conducteurs | ' + stats.total_passagers + ' passagers</small>';
    html += '</div></div>';
    
    // Carte Trajets
    html += '<div class="col-md-3 marge-bas-4">';
    html += '<div class="carte-statistique">';
    html += '<i class="fas fa-car fa-2x text-success"></i>';
    html += '<h3>' + stats.total_trajets + '</h3>';
    html += '<p>Trajets</p>';
    html += '<small>' + stats.total_trajets_actifs + ' actifs</small>';
    html += '</div></div>';
    
    // Carte Réservations
    html += '<div class="col-md-3 marge-bas-4">';
    html += '<div class="carte-statistique">';
    html += '<i class="fas fa-bookmark fa-2x text-warning"></i>';
    html += '<h3>' + stats.total_reservations + '</h3>';
    html += '<p>Réservations</p>';
    html += '</div></div>';
    
    // Carte Messages
    html += '<div class="col-md-3 marge-bas-4">';
    html += '<div class="carte-statistique">';
    html += '<i class="fas fa-envelope fa-2x text-info"></i>';
    html += '<h3>' + stats.total_messages + '</h3>';
    html += '<p>Messages échangés</p>';
    html += '</div></div>';
    
    html += '</div>';
    
    // Ajouter les conteneurs pour graphiques et tableaux
    html += '<div class="row marge-bas-4">';
    html += '<div class="col-md-6"><div class="tableau-recent"><div class="card-header"><h5><i class="fas fa-chart-line"></i> Évolution des inscriptions</h5></div><div class="padding-4"><canvas id="graphique-inscriptions" height="200"></canvas></div></div></div>';
    html += '<div class="col-md-6"><div class="tableau-recent"><div class="card-header"><h5><i class="fas fa-chart-pie"></i> Répartition des rôles</h5></div><div class="padding-4"><canvas id="graphique-roles" height="200"></canvas></div></div></div>';
    html += '</div>';
    
    html += '<div class="row" id="zone-tableaux"></div>';
    
    zone.innerHTML = html;
}

// 4. AFFICHER LES GRAPHIQUES et  Crée les graphiques avec  Chart.js


function afficherGraphiques(stats) {
    // Graphique des inscriptions
    var canvas1 = document.getElementById('graphique-inscriptions');
    if (canvas1 && stats.labels && stats.inscriptions_data) {
        var ctx1 = canvas1.getContext('2d');
        if (graphiqueInscriptions) graphiqueInscriptions.destroy();
        
        graphiqueInscriptions = new Chart(ctx1, {
            type: 'line',
            data: {
                labels: stats.labels,
                datasets: [{
                    label: 'Nouveaux utilisateurs',
                    data: stats.inscriptions_data,
                    borderColor: '#0d6efd',
                    backgroundColor: 'rgba(13,110,253,0.1)',
                    fill: true
                }]
            }
        });
    }
    
    // Graphique des rôles
    var canvas2 = document.getElementById('graphique-roles');
    if (canvas2) {
        var ctx2 = canvas2.getContext('2d');
        if (graphiqueRoles) graphiqueRoles.destroy();
        
        graphiqueRoles = new Chart(ctx2, {
            type: 'pie',
            data: {
                labels: ['Conducteurs', 'Passagers'],
                datasets: [{
                    data: [stats.total_conducteurs, stats.total_passagers],
                    backgroundColor: ['#0d6efd', '#28a745']
                }]
            }
        });
    }
}


// Construit les tableaux des derniers inscrits et trajets
// ============================================
function afficherTableaux(utilisateurs, trajets) {
    var zone = document.getElementById('zone-tableaux');
    if (!zone) return;
    
    var html = '';
    
    // Tableau des derniers inscrits
    html += '<div class="col-md-6 marge-bas-4">';
    html += '<div class="tableau-recent">';
    html += '<div class="card-header"><h5><i class="fas fa-user-plus"></i> Derniers inscrits</h5></div>';
    html += '<div class="table-responsive">';
    html += '<table class="table">';
    html += '<thead><tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Date</th></tr></thead>';
    html += '<tbody>';
    
    for (var i = 0; i < utilisateurs.length; i++) {
        var u = utilisateurs[i];
        var classeRole = (u.role === 'conducteur') ? 'badge-role-conducteur' : 'badge-role-passager';
        var texteRole = (u.role === 'conducteur') ? 'Conducteur' : 'Passager';
        html += '<tr>';
        html += '<td>' + u.prenom + ' ' + u.nom + '</td>';
        html += '<td>' + u.email + '</td>';
        html += '<td><span class="' + classeRole + '">' + texteRole + '</span></td>';
        html += '<td>' + u.date_inscription + '</td>';
        html += '</tr>';
    }
    
    html += '</tbody></table></div></div></div>';
    
    // Tableau des derniers trajets
    html += '<div class="col-md-6 marge-bas-4">';
    html += '<div class="tableau-recent">';
    html += '<div class="card-header"><h5><i class="fas fa-car"></i> Derniers trajets</h5></div>';
    html += '<div class="table-responsive">';
    html += '<table class="table">';
    html += '<thead><tr><th>Conducteur</th><th>Trajet</th><th>Date</th></tr></thead>';
    html += '<tbody>';
    
    for (var i = 0; i < trajets.length; i++) {
        var t = trajets[i];
        html += '<tr>';
        html += '<td>' + t.prenom + ' ' + t.nom + '</td>';
        html += '<td>' + t.depart + ' → ' + t.arrivee + '</td>';
        html += '<td>' + t.date_depart + '</td>';
        html += '</tr>';
    }
    
    html += '</tbody></table></div></div></div>';
    
    zone.innerHTML = html;
}


// 6. fonction deconnecte  : Supprime les données locales et redirige

function deconnecter() {
    sessionStorage.clear();
    localStorage.clear();
    window.location.href = '../index.php';
}