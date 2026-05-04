

//  Gestion de la messagerie pour le conducteur

// Stocke l'identifiant du trajet concerné par la conversation
var conversationTrajetId = null;

// Stocke l'identifiant de l'autre utilisateur soit conducteur ou passager
var conversationAutreId = null;


// FONCTION DE DÉCONNEXION pour Supprime les sessions et redirige vers l'accueil

function deconnecter() {
    sessionStorage.clear();
    localStorage.clear();
    window.location.href = '../index.php';
}
// 1. CHARGEMENT DE LA PAGE
//Initialise la messagerie du conducteur

document.addEventListener('DOMContentLoaded', function() {
    
    //  BOUTON DE DÉCONNEXION =
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            deconnecter();
        });
    }
    // Bouton Retour à l'accueil conducteur
var backBtn = document.getElementById('backToAccueil');
if (backBtn) {
    backBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'accueil_conducteur.php';
    });
}
    
    // RÉCUPÉRATION DES PARAMÈTRES URL id de user et le trajet 
    var urlParams = new URLSearchParams(window.location.search);
    conversationTrajetId = urlParams.get('trajet_id');
    conversationAutreId = urlParams.get('user_id');
    
    if (conversationTrajetId && conversationAutreId) {
        var chatArea = document.getElementById('chatArea');
        if (chatArea) {
            chatArea.style.display = 'flex';
        }
        chargerMessages();
    }
    
    chargerConversations();
    
    // BOUTON ENVOYER MESSAGE 
    var btnEnvoyer = document.getElementById('btnEnvoyerMessage');
    if (btnEnvoyer) {
        btnEnvoyer.addEventListener('click', function() {
            var msg = document.getElementById('messageTexte').value.trim();
            if (msg) {
                envoyerMessage(msg);
            }
        });
    }
    
    // ENVOI AVEC LA TOUCHE ENTRÉE 
    var messageTexte = document.getElementById('messageTexte');
    if (messageTexte) {
        messageTexte.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                var msg = this.value.trim();
                if (msg) {
                    envoyerMessage(msg);
                }
            }
        });
    }
});


// 2. CHARGER LA LISTE DES CONVERSATIONS Récupère toutes les conversations du conducteur

function chargerConversations() {
    var container = document.getElementById('conversationsList');
    if (!container) return;
    
    container.innerHTML = '<p>Chargement des conversations...</p>';
    
    fetch('../api/get_conversations.php')
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status !== 'success') {
            container.innerHTML = '<p>Erreur de chargement</p>';
            return;
        }
        
        if (result.data.length === 0) {
            container.innerHTML = '<p>Aucune conversation.</p>';
            return;
        }
        
        var html = '';
        for (var i = 0; i < result.data.length; i++) {
            var c = result.data[i];
            html += '<div class="conversation-item" onclick="chargerDiscussion(' + c.trajet_id + ',' + c.autre_id + ',\'' + escapeHtml(c.autre_nom) + '\',\'' + escapeHtml(c.trajet_info) + '\')">';
            html += '<div class="conversation-nom">' + escapeHtml(c.autre_nom) + '</div>';
            html += '<div class="conversation-trajet">' + escapeHtml(c.trajet_info) + '</div>';
            html += '<div class="conversation-dernier">' + escapeHtml(c.dernier_message || 'Aucun message') + '</div>';
            html += '</div>';
        }
        container.innerHTML = html;
    })
    .catch(function(error) {
        console.error('Erreur chargement conversations:', error);
        container.innerHTML = '<p>Erreur de chargement.</p>';
    });
}


// 3. CHARGER UNE DISCUSSION  et Affiche la conversation SPÉCIFIQUE  de  passager convenable 

function chargerDiscussion(trajetId, autreId, autreNom, trajetInfo) {
    conversationTrajetId = trajetId;
    conversationAutreId = autreId;
    
    var chatAvec = document.getElementById('chatAvec');
    if (chatAvec) {
        chatAvec.innerHTML = 'Discussion avec ' + escapeHtml(autreNom) + '<small>' + escapeHtml(trajetInfo) + '</small>';
    }
    
    var chatArea = document.getElementById('chatArea');
    if (chatArea) {
        chatArea.style.display = 'flex';
    }
    
    chargerMessages();
    
    // Mettre à jour l'élément actif dans la liste
    var items = document.querySelectorAll('.conversation-item');
    for (var i = 0; i < items.length; i++) {
        items[i].classList.remove('active');
    }
}


// CHARGER LES MESSAGES D'UNE CONVERSATION
// Récupère tous les messages échangés

function chargerMessages() {
    var messagesList = document.getElementById('messagesList');
    if (!messagesList) return;
    
    messagesList.innerHTML = '<div class="loading">Chargement des messages...</div>';
    
    fetch('../api/lire_messages_conducteur.php?trajet_id=' + conversationTrajetId + '&autre_id=' + conversationAutreId)
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        if (result.status !== 'success') {
            messagesList.innerHTML = '<div class="error">Erreur: ' + escapeHtml(result.message) + '</div>';
            return;
        }
        
        if (result.data.length === 0) {
            messagesList.innerHTML = '<div class="no-messages">Aucun message. Envoyez votre premier message !</div>';
            return;
        }
        
        var html = '';
        var userId = sessionStorage.getItem('user_id');
        var dernierExpediteur = null;
        
        for (var i = 0; i < result.data.length; i++) {
            var m = result.data[i];
            var classe = (m.expediteur_id == userId) ? 'message-moi' : 'message-autre';
            
            // Ajouter une classe pour réduire l'espace si même expéditeur
            var espaceClasse = '';
            if (dernierExpediteur === m.expediteur_id) {
                espaceClasse = ' message-same-sender';
            }
            
            var date = new Date(m.created_at);
            var dateStr = date.toLocaleDateString('fr-FR') + ' ' + date.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'});
            
            html += '<div class="' + classe + espaceClasse + '">';
            html += '<div class="message-bulle">';
            html += '<div class="message-texte">' + escapeHtml(m.message) + '</div>';
            html += '<div class="message-date">' + dateStr + '</div>';
            html += '</div></div>';
            
            dernierExpediteur = m.expediteur_id;
        }
        
        messagesList.innerHTML = html;
        messagesList.scrollTop = messagesList.scrollHeight;
    })
    .catch(function(error) {
        console.error('Erreur chargement messages:', error);
        messagesList.innerHTML = '<div class="error">Erreur de chargement des messages</div>';
    });
}


//  Envoie un message au passager
//  variable texte contirnt  Le message à envoyer

function envoyerMessage(texte) {
    if (!conversationTrajetId || !conversationAutreId) {
        alert('Sélectionnez une conversation d\'abord');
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
            chargerMessages();
            chargerConversations();
        } else {
            alert('Erreur: ' + result.message);
        }
    })
    .catch(function(error) {
        console.error('Erreur envoi message:', error);
        alert('Erreur lors de l\'envoi du message');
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