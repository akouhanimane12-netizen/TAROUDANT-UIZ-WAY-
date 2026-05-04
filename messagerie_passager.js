//  Gestion de la messagerie pour le passager


// Variables  pour récupère les paramètres envoyés dans l'URL pour identifier la conversation à afficher


var urlParams = new URLSearchParams(window.location.search);

// Récupère l'ID du trajet 
var conversationTrajetId = urlParams.get('trajet_id') ? parseInt(urlParams.get('trajet_id'), 10) : null;

// Récupère l'ID de l'autre utilisateur
var conversationAutreId = urlParams.get('user_id') ? parseInt(urlParams.get('user_id'), 10) : null;

// Récupère le nom de l'autre utilisateur 
var conversationAutreNom = urlParams.get('nom') || '';

// Récupère la description du trajet 
var conversationTrajetInfo = urlParams.get('trajet') || '';


//  CHARGEMENT DE LA PAGE Initialise la messagerie du passager

document.addEventListener('DOMContentLoaded', function() {
    var userId = sessionStorage.getItem('user_id') || localStorage.getItem('user_id');
    var userRole = sessionStorage.getItem('user_role') || localStorage.getItem('user_role');

    if (!userId || userRole !== 'passager') {
        alert('Acces non autorise');
        window.location.href = 'formulaire_connexion_passager.php';
        return;
    }

    var backBtn = document.getElementById('backToAccueil');
    if (backBtn) {
        backBtn.addEventListener('click', function() {
            window.location.href = 'accueil_passager.php';
        });
    }

    var envoyerBtn = document.getElementById('btnEnvoyerMessage');
    if (envoyerBtn) {
        envoyerBtn.addEventListener('click', function() {
            envoyerMessage();
        });
    }

    var messageTexte = document.getElementById('messageTexte');
    if (messageTexte) {
        messageTexte.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                envoyerMessage();
            }
        });
    }

    if (conversationTrajetId && conversationAutreId) {
    var chatArea = document.getElementById('chatArea');
    var chatAvec = document.getElementById('chatAvec');
    if (chatArea) chatArea.style.display = 'flex';
    if (chatAvec) chatAvec.innerHTML = 'Discussion avec ' + escapeHtml(conversationAutreNom) + '<small>' + escapeHtml(conversationTrajetInfo) + '</small>';
    chargerMessages(conversationTrajetId, conversationAutreId);
    chargerConversations();  // ← AJOUTER CETTE LIGNE
} else {
    chargerConversations();
}
});


// 2. CHARGER LA LISTE DES CONVERSATIONS Récupère toutes les conversations du passager

function chargerConversations() {
    var container = document.getElementById('conversationsList');
    if (!container) return;

    container.innerHTML = '<p>Chargement des conversations...</p>';

    fetch('../api/get_conversations.php')
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success' && result.data && result.data.length > 0) {
            var html = '';
            for (var i = 0; i < result.data.length; i++) {
                var conv = result.data[i];
                var dernierMsg = conv.dernier_message && conv.dernier_message !== 'Aucun message' 
                    ? conv.dernier_message.substring(0, 50) 
                    : 'Aucun message';
                if (conv.dernier_message && conv.dernier_message.length > 50) dernierMsg = dernierMsg + '...';
                
                html += '<div class="conversation-item" onclick="chargerDiscussion(' + conv.trajet_id + ', ' + conv.autre_id + ', \'' + escapeHtml(conv.autre_nom) + '\', \'' + escapeHtml(conv.trajet_info) + '\')">';
                html += '<div class="conversation-nom">' + escapeHtml(conv.autre_nom) + '</div>';
                html += '<div class="conversation-trajet">' + escapeHtml(conv.trajet_info) + '</div>';
                html += '<div class="conversation-dernier">' + escapeHtml(dernierMsg) + '</div>';
                html += '</div>';
            }
            container.innerHTML = html;
        } else {
            container.innerHTML = '<p>Aucune conversation.</p>';
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement conversations:', error);
        container.innerHTML = '<p>Erreur de chargement.</p>';
    });
}

// CHARGER LES MESSAGES D'UNE CONVERSATION et Récupère tous les messages échangés

function chargerMessages(trajetId, autreId) {
    var messagesList = document.getElementById('messagesList');
    if (!messagesList) return;
    
    messagesList.innerHTML = '<div style="text-align:center; padding:20px;">Chargement...</div>';
    
    var url = '../api/lire_messages_conducteur.php?trajet_id=' + trajetId + '&autre_id=' + autreId;
    
    fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success' && result.data) {
            if (result.data.length === 0) {
                messagesList.innerHTML = '<div style="text-align:center; padding:20px;">Aucun message.</div>';
            } else {
                var html = '';
                var userId = sessionStorage.getItem('user_id');
                for (var i = 0; i < result.data.length; i++) {
                    var msg = result.data[i];
                    var estMoi = (msg.expediteur_id == userId);
                    var classe = estMoi ? 'message-moi' : 'message-autre';
                    var date = new Date(msg.created_at);
                    var dateStr = date.toLocaleDateString('fr-FR') + ' ' + date.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'});
                    html += '<div class="message ' + classe + '"><div class="message-bulle"><div class="message-texte">' + escapeHtml(msg.message) + '</div><div class="message-date">' + dateStr + '</div></div></div>';
                }
                messagesList.innerHTML = html;
                messagesList.scrollTop = messagesList.scrollHeight;
            }
        } else {
            messagesList.innerHTML = '<div style="text-align:center; padding:20px;">Erreur: ' + escapeHtml(result.message || 'Donnees invalides') + '</div>';
        }
    })
    .catch(function(error) {
        console.error('Erreur chargement messages:', error);
        messagesList.innerHTML = '<div style="text-align:center; padding:20px; color:red;">Erreur de chargement.</div>';
    });
}


// CHARGER UNE DISCUSSION  et Affiche la conversation avec le  conducteur SPÉCIFIQUE

function chargerDiscussion(trajetId, autreId, autreNom, trajetInfo) {
    conversationTrajetId = trajetId;
    conversationAutreId = autreId;
    conversationAutreNom = autreNom;
    conversationTrajetInfo = trajetInfo;
    
    var chatArea = document.getElementById('chatArea');
    var chatAvec = document.getElementById('chatAvec');
    if (chatArea) chatArea.style.display = 'flex';
    if (chatAvec) chatAvec.innerHTML = 'Discussion avec ' + escapeHtml(autreNom) + '<small>' + escapeHtml(trajetInfo) + '</small>';
    
    chargerMessages(trajetId, autreId);
    
    var items = document.querySelectorAll('.conversation-item');
    for (var i = 0; i < items.length; i++) {
        items[i].classList.remove('active');
    }
}

//  Envoie un message au conducteur

function envoyerMessage() {
    if (!conversationTrajetId || !conversationAutreId) {
        alert('Selectionnez une conversation');
        return;
    }
    
    var texte = document.getElementById('messageTexte').value.trim();
    if (!texte) {
        alert('Ecrivez un message');
        return;
    }
    
    var formData = new FormData();
    formData.append('destinataire_id', conversationAutreId);
    formData.append('trajet_id', conversationTrajetId);
    formData.append('message', texte);
    
    fetch('../api/envoyer_message.php', {
        method: 'POST',
        body: formData
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status === 'success') {
            var messageTexte = document.getElementById('messageTexte');
            if (messageTexte) {
                messageTexte.value = '';
            }
            chargerMessages(conversationTrajetId, conversationAutreId);
            chargerConversations();
        } else {
            alert('Erreur: ' + result.message);
        }
    })
    .catch(function(error) {
        console.error('Erreur envoi message:', error);
        alert('Erreur lors de l\'envoi');
    });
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


// 6. BOUTON DE DÉCONNEXION
var logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Supprimer les données de session
        sessionStorage.removeItem('user_id');
        sessionStorage.removeItem('user_role');
        localStorage.removeItem('user_id');
        localStorage.removeItem('user_role');
        
        // Rediriger vers la page de cacceuil
        window.location.href = '../index.php';
    });
}