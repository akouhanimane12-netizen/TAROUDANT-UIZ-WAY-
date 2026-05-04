
// RÔLE : Fonctions globales utilisées sur tout le site

// Vérifie si l'utilisateur est authentifié

function checkAuth() {
    var userNom = sessionStorage.getItem("user_nom") || localStorage.getItem("user_nom");
    if (!userNom) {
        console.log("Mode test - utilisateur non connecte");
    }
    return userNom;
}


// Déconnexion de l'utilisateur

function logout() {
    sessionStorage.clear();
    localStorage.clear();
    window.location.href = "../index.php";
}


// Formate une date au format français

function formatDate(dateString) {
    var date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}


// Contact WhatsApp numéro et message 

function contacterWhatsApp(telephone, prenom, nom, trajetInfo) {
    if (!telephone || telephone === 'null' || telephone === '') {
        alert("Ce conducteur n'a pas encore enregistré son numéro.");
        return;
    }
    
    var numero = telephone.toString().replace(/\s/g, '').replace(/-/g, '');
    
    if (numero.startsWith('0')) {
        numero = '212' + numero.substring(1);
    }
    if (numero.startsWith('+212')) {
        numero = numero.substring(1);
    }
    if (!numero.startsWith('212')) {
        numero = '212' + numero;
    }
    
    var message = 'Bonjour ' + prenom + ' ' + nom + ',%0A%0AJe vous contacte depuis UIZ Way concernant votre trajet : ' + trajetInfo + '.%0A%0AMerci !';
    window.open('https://wa.me/' + numero + '?text=' + message, '_blank');
}


document.addEventListener('DOMContentLoaded', function() {
    var logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }
    
    checkAuth();
});