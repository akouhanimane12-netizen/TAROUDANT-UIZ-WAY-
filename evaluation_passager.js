
// Gestion des évaluations notes et commentaires



var currentNote = 0;
var trajetId = null;
var conducteurId = null;

// Initialise les étoiles et les boutons d'évaluation

document.addEventListener('DOMContentLoaded', function() {
    // Récupère les paramètres depuis l'URL
    var urlParams = new URLSearchParams(window.location.search);
    trajetId = urlParams.get('trajet_id');
    conducteurId = urlParams.get('conducteur_id');
    var conducteurNom = decodeURIComponent(urlParams.get('nom') || 'Conducteur');
    
    // Vérifie que les paramètres sont présents
    if (!trajetId || !conducteurId) {
        var messageDiv = document.getElementById('message');
        if (messageDiv) {
            messageDiv.innerHTML = '<div class="error-msg">Paramètres manquants</div>';
        }
        return;
    }
    
    // Affiche le nom du conducteur à évaluer
    var conducteurNomDiv = document.getElementById('conducteurNom');
    if (conducteurNomDiv) {
        conducteurNomDiv.textContent = conducteurNom;
    }
    
    // Gestion des étoiles 
    var stars = document.querySelectorAll('.stars i');
    for (var i = 0; i < stars.length; i++) {
        stars[i].addEventListener('click', function() {
            var value = parseInt(this.getAttribute('data-value'), 10);
            setNote(value);
        });
        
        // Gestion des étoiles  si on survo)
        stars[i].addEventListener('mouseenter', function() {
            var value = parseInt(this.getAttribute('data-value'), 10);
            highlightStars(value);
        });
    }
    
    // Gestion des étoiles si on  quitter la zone
    var starsContainer = document.querySelector('.stars');
    if (starsContainer) {
        starsContainer.addEventListener('mouseleave', function() {
            highlightStars(currentNote);
        });
    }
    
    // Bouton Annuler pour annuler evaluation de condecteur
    var btnAnnuler = document.getElementById('btnAnnuler');
    if (btnAnnuler) {
        btnAnnuler.addEventListener('click', function() {
            window.location.href = 'mes_reservations.php';
        });
    }
    
    // Bouton Envoyer soumet l'evaluation
    var btnEnvoyer = document.getElementById('btnEnvoyer');
    if (btnEnvoyer) {
        btnEnvoyer.addEventListener('click', function() {
            envoyerEvaluation();
        });
    }
});

//Enregistre la note sélectionnée par l'utilisateur

function setNote(value) {
    currentNote = value;
    var noteValueInput = document.getElementById('noteValue');
    if (noteValueInput) {
        noteValueInput.value = value;
    }
    highlightStars(value);
}

//Met en surbrillance les étoiles jusqu'à la valeur donnée chaque nombre signifier une evaluation


function highlightStars(value) { //  value :Le nombre d'étoiles à surligner
    var stars = document.querySelectorAll('.stars i');
    for (var i = 0; i < stars.length; i++) {
        if (i < value) {
            stars[i].className = 'fas fa-star';
            stars[i].style.color = '#ffc107';
        } else {
            stars[i].className = 'far fa-star';
            stars[i].style.color = '#dddddd';
        }
    }
}

//  Envoie la note et le commentaire à l'API

function envoyerEvaluation() {
    //  variable currentNote pour Vérifie qu'une note a été sélectionnée
    if (currentNote === 0) {
        var messageDiv = document.getElementById('message');
        if (messageDiv) {
            messageDiv.innerHTML = '<div class="error-msg">Veuillez sélectionner une note</div>';
        }
        return;
    }
    
    // Récupère le commentaire saisir apres evauation
    var commentaireInput = document.getElementById('commentaire');
    var commentaire = commentaireInput ? commentaireInput.value : '';
    
    // Récupère l'ID du passager connecté
    var passagerId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    
    if (!passagerId) {
        var messageDiv = document.getElementById('message');
        if (messageDiv) {
            messageDiv.innerHTML = '<div class="error-msg">Utilisateur non identifie</div>';
        }
        return;
    }
    
    // Prépare les données du formulaire
    var formData = new FormData();
    formData.append('trajet_id', trajetId);
    formData.append('conducteur_id', conducteurId);
    formData.append('note', currentNote);
    formData.append('commentaire', commentaire);
    
    // Envoi de la requête à l'API
    fetch('../api/evaluer_conducteur.php', {
        method: 'POST',
        body: formData
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        var messageDiv = document.getElementById('message');
        if (result.status === 'success') {
            if (messageDiv) {
                messageDiv.innerHTML = '<div class="success-msg">Merci pour votre evaluation !</div>';
            }
           
            setTimeout(function() {
                window.location.href = 'mes_reservations.php';
            }, 2000);
        } else {
            if (messageDiv) {
                messageDiv.innerHTML = '<div class="error-msg">' + result.message + '</div>';
            }
        }
    })
    .catch(function(error) {
        console.error('Erreur evaluation:', error);
        var messageDiv = document.getElementById('message');
        if (messageDiv) {
            messageDiv.innerHTML = '<div class="error-msg">Erreur de connexion au serveur</div>';
        }
    });
}