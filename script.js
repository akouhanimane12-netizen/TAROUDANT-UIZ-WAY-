
//Gestion du menu hamburger, slider et témoignages


// Échappe les caractères HTML pour éviter les attaques XSS
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}

// la FONCTION Charger les témoignages depuis l'API

function chargerTemoignages() {
    var container = document.getElementById('commentsContainer');
    if (!container) return;
    
    fetch('api/get_temoignages.php')
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.status === 'success' && data.data.length > 0) {
                var html = '';
                for (var i = 0; i < data.data.length; i++) {
                    var t = data.data[i];
                    var date = new Date(t.date_creation);
                    var dateStr = date.toLocaleDateString('fr-FR') + ' à ' + date.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'});
                    
                    html += '<div class="comments-container">';
                    html += '<div class="avatar"><img src="' + t.avatar + '" alt="avatar"></div>';
                    html += '<h4 class="auteur_commentaire">' + escapeHtml(t.auteur) + '</h4>';
                    html += '<p class="text_commentaire">' + escapeHtml(t.message) + '</p>';
                    html += '<p class="date_commentaire">Posté le ' + dateStr + '</p>';
                    html += '</div>';
                }
                container.innerHTML = html;
            } else {
                container.innerHTML = '<p>Aucun témoignage pour le moment.</p>';
            }
        })
        .catch(function(error) {
            console.error('Erreur chargement témoignages:', error);
            container.innerHTML = '<p>Erreur de chargement des témoignages.</p>';
        });
}


// FONCTION : Ajouter un témoignage via l'API

function ajouterTemoignage(nom, prenom, message) {
    var formData = new FormData();
    formData.append('nom', nom);
    formData.append('prenom', prenom);
    formData.append('message', message);
    
    fetch('api/ajouter_temoignage.php', {
        method: 'POST',
        body: formData
    })
    .then(function(response) {
        return response.json();
    })
    .then(function(result) {
        var responseDiv = document.getElementById('commentMessageResponse');
        if (result.status === 'success') {
            responseDiv.innerHTML = '<div class="success" style="color:green;"> ' + result.message + '</div>';
            document.getElementById('commentForm').reset();
            chargerTemoignages();
            setTimeout(function() {
                responseDiv.innerHTML = '';
            }, 3000);
        } else {
            responseDiv.innerHTML = '<div class="error" style="color:red;"> ' + result.message + '</div>';
        }
    })
    .catch(function(error) {
        console.error('Erreur ajout témoignage:', error);
        alert('Erreur lors de l\'envoi');
    });
}


// INITIALISATION AU CHARGEMENT DE LA PAGE

document.addEventListener('DOMContentLoaded', function() {
    // Charger les témoignages
    chargerTemoignages();

    // MENU HAMBURGER 
    var hamburger = document.getElementById('hamburger');
    var menu = document.getElementById('menu');
    var overlay = document.getElementById('menu-overlay');

    if (hamburger && menu && overlay) {
        hamburger.addEventListener('click', function() {
            menu.classList.toggle('active');
            overlay.classList.toggle('active');
        });

        overlay.addEventListener('click', function() {
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });

        var menuLinks = menu.querySelectorAll('a');
        for (var i = 0; i < menuLinks.length; i++) {
            menuLinks[i].addEventListener('click', function() {
                menu.classList.remove('active');
                overlay.classList.remove('active');
            });
        }
    }

    //  HEADER SCROLL 
    var header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    //  FORMULAIRE COMMENTAIRES 
    var toggle = document.getElementById('titleForm');
    var form = document.getElementById('commentForm');
    var success = document.getElementById('successMessage');

    if (toggle && form) {
        toggle.addEventListener('click', function() {
            if (form.style.display === 'none' || form.style.display === '') {
                form.style.display = 'flex';
                if (success) success.style.display = 'none';
            } else {
                form.style.display = 'none';
            }
        });
    }

    // Soumission du formulaire
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            var nomInput = document.getElementById('commentNom');
            var prenomInput = document.getElementById('commentPrenom');
            var texteInput = document.getElementById('commentMessage');

            var nom = nomInput ? nomInput.value.trim() : '';
            var prenom = prenomInput ? prenomInput.value.trim() : '';
            var texte = texteInput ? texteInput.value.trim() : '';

            if (!nom || !prenom || !texte) {
                alert('Veuillez remplir tous les champs');
                return;
            }

            ajouterTemoignage(nom, prenom, texte);
            form.style.display = 'none';
        });
    }

    // SLIDER CONDUCTEURS 
    var wrapper = document.querySelector('.cards-wrapper');
    var btnRight = document.getElementById('btn-right');
    var btnLeft = document.getElementById('btn-left');

    if (wrapper && btnRight) {
        btnRight.addEventListener('click', function() {
            wrapper.scrollBy({ left: 280, behavior: 'smooth' });
        });
    }

    if (wrapper && btnLeft) {
        btnLeft.addEventListener('click', function() {
            wrapper.scrollBy({ left: -280, behavior: 'smooth' });
        });
    }

    // CONTACT CONDUCTEUR 
    var contactButtons = document.querySelectorAll('.contact-conducteur');
    for (var i = 0; i < contactButtons.length; i++) {
        contactButtons[i].addEventListener('click', function(e) {
            var card = this.closest('.card');
            if (card) {
                card.classList.toggle('blurred');
                card.classList.toggle('affiche-contact');
            }
        });
    }
});