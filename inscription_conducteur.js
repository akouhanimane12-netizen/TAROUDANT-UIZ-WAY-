
// RÔLE : Inscription d'un nouveau conducteur


document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('inscriptionConducteurForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var formData = new FormData();
            formData.append('nom', document.getElementById('nom').value);
            formData.append('prenom', document.getElementById('prenom').value);
            formData.append('email', document.getElementById('email').value);
            formData.append('telephone', document.getElementById('telephone').value);
            formData.append('password', document.getElementById('password').value);
            formData.append('etablissement', document.getElementById('etablissement').value);
            formData.append('role', 'conducteur');
            
            fetch('../api/inscription.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                if (result.status === 'success') {
                    alert('Inscription réussie ! Connectez-vous.');
                    window.location.href = 'Formulaire_Connexion_conducteur.php';
                } else {
                    alert('Erreur: ' + result.message);
                }
            })
            .catch(function(error) {
                console.error('Erreur:', error);
                alert('Erreur de connexion au serveur');
            });
        });
    }
});