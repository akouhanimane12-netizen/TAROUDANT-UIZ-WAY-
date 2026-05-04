
// RÔLE : Inscription d'un nouveau passager


document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('inscriptionPassagerForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var password = document.getElementById('password').value;
            var confirm = document.getElementById('confirm').value;
            
            if (password !== confirm) {
                alert("Les mots de passe ne correspondent pas.");
                return;
            }
            
            var formData = new FormData();
            formData.append('nom', document.getElementById('nom').value);
            formData.append('prenom', document.getElementById('prenom').value);
            formData.append('email', document.getElementById('email').value);
            formData.append('telephone', document.getElementById('telephone').value);
            formData.append('password', password);
            formData.append('role', 'passager');
            formData.append('etablissement', document.getElementById('etablissement').value);
            
            fetch('../api/inscription.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                if (result.status === 'success') {
                    alert("Inscription réussie ! Vous pouvez maintenant vous connecter.");
                    window.location.href = "formulaire_connexion_passager.php";
                } else {
                    alert(result.message);
                }
            })
            .catch(function(error) {
                console.error('Erreur:', error);
                alert("Erreur de connexion au serveur.");
            });
        });
    }
});