document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginConducteurForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            var email = document.getElementById('email').value;
            var password = document.getElementById('password').value;
            
            var urlParams = new URLSearchParams(window.location.search);
            var redirectParam = urlParams.get('redirect');
            
            console.log('redirectParam = ' + redirectParam);
            
            var formData = new FormData();
            formData.append('email', email);
            formData.append('password', password);
            formData.append('role', 'conducteur');
            
            fetch('../api/login.php', {
                method: 'POST',
                body: formData
            })
            .then(function(response) {
                return response.json();
            })
            .then(function(result) {
                console.log('result = ', result);
                
                if (result.status === 'success') {
                    sessionStorage.setItem('user_id', result.user_id);
                    sessionStorage.setItem('user_nom', result.user_nom);
                    sessionStorage.setItem('user_role', result.user_role);
                    localStorage.setItem('user_id', result.user_id);
                    localStorage.setItem('user_nom', result.user_nom);
                    localStorage.setItem('user_role', result.user_role);
                    
              
                    if (redirectParam === 'admin') {
                        window.location.href = 'tableau_bord_admin.php';
                    } else {
                        window.location.href = 'accueil_conducteur.php';
                    }
                } else {
                    alert('Erreur: ' + result.message);
                }
            })
            .catch(function(error) {
                console.error('Erreur connexion:', error);
                alert('Erreur de connexion au serveur');
            });
        });
    }
});