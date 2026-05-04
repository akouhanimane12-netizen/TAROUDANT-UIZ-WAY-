<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8"/>
    <title>Taroudant Way - Covoiturage Étudiant</title>
    <meta name="description" content="UIZ Way - Covoiturage étudiant à Taroudant pour ENSIASD et FPT. Trouvez un trajet simple, économique et convivial.">
<meta name="keywords" content="covoiturage, Taroudant, ENSIASD, FPT, étudiant, trajet">
<meta name="author" content="UIZ Way">
<meta property="og:title" content="UIZ Way - Covoiturage Étudiant">
<meta property="og:description" content="Partagez vos trajets vers l'université">
   
    <link rel="stylesheet" href="bootstrap/bootstrap-custom.css">
    
    
    <link href="css/style.css" rel="stylesheet">
    
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
</head>
<body>
    <div class="container">
        <header id="header">
            <div class="logo">
                <img src="image/ge-removebg-preview.png" alt="Logo Taroudant Way">
            </div>

            <div class="menu" id="menu">
                <ul>
                    <li><a href="#accueil">Accueil</a></li>
                    <li><a href="#aproposdenous">A propos</a></li>
                    <li><a href="#nosconducteur">Nos conducteurs</a></li>
                    <li><a href="#commentaire">Témoignages</a></li>
                    <li><a href="#aide">Aide</a></li>
                    <li><a href="#equipe">Notre Equipe</a></li>
                      <li><a href="pages/legal.php"> Mentions légales</a></li>
                      <li><a href="pages/Formulaire_Connexion_conducteur.php?redirect=admin">Admin Dashboard</a></li>
</ul>
                </ul>
            </div>

            <div class="icone" id="hamburger">
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-list" viewBox="0 0 16 16">
                    <path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/>
                </svg>
            </div>

            <div class="menu-overlay" id="menu-overlay"></div>
        </header>

        <nav id="accueil">
            <div class="titre">
                <h1>Bienvenue sur Taroudant Way !</h1>
                <h2>Allons à l'université</h2>
            </div>
            <div class="text">
                <p>Partage tes trajets avec d'autres étudiants de l'université pour rendre tes déplacements vers l'<span>ENSIASD</span> et la <span>FPT</span> plus simples, économiques et conviviaux.</p>
            </div>
            <div class="bouton">
    <div class="btn1">
        <a href="pages/Formulaire_Connexion_conducteur.php">
            <i class="fas fa-car"></i> Etudiant Conducteur
        </a>
    </div>
    <div class="btn2">
        <a href="pages/formulaire_connexion_passager.php">
            <i class="fas fa-user-graduate"></i> Etudiant Passager
        </a>
    </div>
</div>
            <div class="vide">
                <img src="image/z.png" alt="Illustration covoiturage étudiant">
            </div>
        </nav>
    </div>

    <section id="aproposdenous">
        <div class="aproposdenous">
            <h2>A propos de nous</h2>
            <div class="contenu">
                <div class="voiture">
                    <img src="image/picture1.jpeg" alt="Covoiturage étudiant">
                </div>
                <div class="texte">
                    <p>Notre plateforme facilite le covoiturage entre étudiants à Taroudant, spécifiquement pour les trajets vers l'<strong>ENSIASD</strong> (École Nationale des Sciences Appliquées) et la <strong>FPT</strong> (Faculté Polydisciplinaire de Taroudant). L'objectif est de rendre vos déplacements vers les campus plus simples, économiques et conviviaux. Rejoignez notre communauté pour partager vos trajets, rencontrer d'autres étudiants et contribuer à un mode de transport plus écologique.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="nosconducteur" class="section-container">
        <h1>Nos conducteurs</h1>
        <div class="slider-container">
            <button class="slide-btn" id="btn-left">&#60;</button>
            <div class="cards-wrapper">
                <div class="card">
                    <div class="info-conducteur">
                        <img src="image/Conducteur-photo1.jpg" alt="Conducteur 1">
                        <h3 class="nom-conducteur">Ranya AL ALAOUI</h3>
                        <p class="voiture-conducteur">Voiture: BMW</p>
                        <p class="disponible">Disponible: Mardi, Samedi</p>
                        <p class="Trajet-condcuteur">Trajet : Centre Taroudant → ENSIASD</p>
                    </div>
                    
                    <div class="driver-contact hidden">
                        <p>Téléphone : 06 61 15 34 46</p>
                        <p>Email : Ranya.ALALAOUI@etudiant.uiz.ac.ma</p>
                    </div>
                    <a href="https://wa.me/212674596249" target="_blank" class="contact-conducteur">Contacter</a>
                </div>
                <div class="card">
                    <div class="info-conducteur">
                        <img src="image/conducteur1.jpg" alt="Conducteur 2">
                        <h3 class="nom-conducteur">Yassine KETTANI</h3>
                        <p class="voiture-conducteur">Voiture: Dacia Sandero</p>
                        <p class="disponible">Disponible: Lundi à Vendredi</p>
                        <p class="Trajet-condcuteur">Trajet: Ouled Teima → ENSIASD → FPT</p>
                    </div>
                    <div class="driver-contact hidden">
                        <p>Téléphone : 06 82 27 14 10</p>
                        <p>Email : Yassine.KETTANI@etudiant.uiz.ac.ma</p>
                    </div>
                    <a href="https://wa.me/212674596249" target="_blank" class="contact-conducteur">Contacter</a>
                </div>
                <div class="card">
                    <div class="info-conducteur">
                        <img src="image/conducteur2.jpg" alt="Conducteur 3">
                        <h3 class="nom-conducteur">Sara BENALI</h3>
                        <p class="voiture-conducteur">Voiture: Peugeot 208</p>
                        <p class="disponible">Disponible: Mardi, Jeudi</p>
                        <p class="Trajet-condcuteur">Trajet: Hay Salam → FPT → ENSIASD</p>
                    </div>
                    <div class="driver-contact hidden">
                        <p>Téléphone : 06 01 14 76 44</p>
                        <p>Email : Sara.BENALI@etudiant.uiz.ac.ma</p>
                    </div>
                    <a href="https://wa.me/212674596249" target="_blank" class="contact-conducteur">Contacter</a>
                </div>
                <div class="card">
                    <div class="info-conducteur">
                        <img src="image/conducteur-photo4 (1).jpg" alt="Conducteur 4">
                        <h3 class="nom-conducteur">Ahmed EL FASSI</h3>
                        <p class="voiture-conducteur">Voiture: Renault Clio</p>
                        <p class="disponible">Disponible: Lundi à Vendredi</p>
                        <p class="Trajet-condcuteur">Trajet : Taroudant → ENSIASD → FPT</p>
                    </div>
                    <div class="driver-contact hidden">
                        <p>Téléphone : 06 45 20 90 11</p>
                        <p>Email : Ahmed.ELFASSI@etudiant.uiz.ac.ma</p>
                    </div>
                    <a href="https://wa.me/212674596249" target="_blank" class="contact-conducteur">Contacter</a>
                </div>

            </div>
           <button class="slide-btn" id="btn-right">&#62;</button>
        </div>
    </section>

    <section id="commentaire">
        <div class="Titre">
            <h2>Ce que disent nos étudiants</h2>
            <h5>Expériences des utilisateurs de Taroudant Way</h5>
        </div>
        <div class="comments" id="commentsContainer">
    <div class="loading">Chargement des témoignages...</div>
</div>
        <div class="ajout-commentaire" id="titleForm">
            Ajouter un commentaire ...
        </div>
        <div id="successMessage" class="success" style="display:none;">
            Commentaire envoyé !
        </div>
        <form class="champs_commentaire" id="commentForm">
    <input type="text" id="commentNom" placeholder="Votre nom" required>
    <input type="text" id="commentPrenom" placeholder="Votre prénom" required>
    <textarea cols="50" rows="2" id="commentMessage" placeholder="Votre commentaire..." required></textarea>
    <button type="submit">Publier</button>
</form>
<div id="commentMessageResponse"></div>
    </section>

    <section id="aide">
        <div class="Aide">
            <h2>Aide</h2>
            <p>Première visite ? Pas de souci ! En moins de deux minutes, découvrez comment utiliser notre site pour trouver votre trajet entre étudiants de l'ENSIASD et de la FPT à Taroudant.</p>
<!--
            <div class="connexion">
                <video width="600px" height="400px" controls autoplay muted loop>
                    <source src="image/video.mp4" type="video/mp4">
                    <source src="image/video.webm" type="video/webm">
                    Votre navigateur ne supporte pas la lecture de vidéos HTML5.
                </video>
            </div>-->
        </div>
    </section>

    <footer>
        <section class="equipe">
            <div class="top">
                <h1>Rencontrez l'équipe derrière Taroudant Way</h1>
            </div>
            <div class="devlps">
                <section class="dev">
                    <img src="image/Omar Ait Ali.png" alt="Développeur 1">
                    <h4>Omar Ait Ali</h4>
                    <p>Étudiant FPT - Informatique Appliquee</p>
                    <a class="lien" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin"></i></a>
                    <a class="lien" href="https://github.com/" target="_blank"><i class="fab fa-github"></i></a>
                    <a class="lien" href="mailto:contact@taroudantway.ma"><i class="fas fa-envelope"></i></a>
                </section>
                <section id="equipe" class="dev">
                    <img src="image/Ahmed.png" alt="Développeur 2">
                    <h4>Ahmed El Hajoui</h4>
                    <p>Étudiant FPT - Genie Informatique</p>
                    <a class="lien" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin"></i></a>
                    <a class="lien" href="https://github.com/" target="_blank"><i class="fab fa-github"></i></a>
                    <a class="lien" href="mailto:contact@taroudantway.ma"><i class="fas fa-envelope"></i></a>
                </section>
                <section class="dev">
                    <img src="image/image2.PNG" alt="Développeur 3">
                    <h4>Imane Ait Laasri</h4>
                    <p>Étudiante ENSIASD - Génie logiciel</p>
                    <a class="lien" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin"></i></a>
                    <a class="lien" href="https://github.com/" target="_blank"><i class="fab fa-github"></i></a>
                    <a class="lien" href="mailto:contact@taroudantway.ma"><i class="fas fa-envelope"></i></a>
                </section>
                <section class="dev">
                    <img src="image/image1.png" alt="Développeur 4">
                    <h4>Latifa El Guerouani</h4>
                    <p>Étudiante ENSIASD - Développement logiciel</p>
                    <a class="lien" href="https://www.linkedin.com/" target="_blank"><i class="fab fa-linkedin"></i></a>
                    <a class="lien" href="https://github.com/" target="_blank"><i class="fab fa-github"></i></a>
                    <a class="lien" href="mailto:contact@taroudantway.ma"><i class="fas fa-envelope"></i></a>
                </section>
            </div>
        </section>
    </footer>

    <div style="text-align:center; margin-top:20px;">
       <a href="https://wa.me/212674596249?text=Bonjour%2C%20j%27ai%20une%20question%20concernant%20votre%20plateforme%20de%20covoiturage%20UIZ%20Way.%20Merci%20de%20me%20contacter." target="_blank" id="contacter">
    💬 Contacter l'équipe sur WhatsApp
</a>
    </div>

    <div class="mission">
        <p>Notre mission est de créer une solution de covoiturage moderne pour les étudiants de l'<strong>ENSIASD</strong> (École Nationale Superieure de L'intelligence Artificielle et Sciences des Données) et de la <strong>FPT</strong> (Faculté Polydisciplinaire de Taroudant)</p>
    </div>

    <footer>
        <p>© 2026 Taroudant Way - ENSIASD & FPT - Tous droits réservés</p>
        <div class="social-footer">
        <a href="https://www.facebook.com" target="_blank" class="social-icon"><i class="fab fa-facebook-f"></i></a>
        <a href="https://www.instagram.com" target="_blank" class="social-icon"><i class="fab fa-instagram"></i></a>
        <a href="https://www.linkedin.com" target="_blank" class="social-icon"><i class="fab fa-linkedin-in"></i></a>
        <a href="https://www.twitter.com" target="_blank" class="social-icon"><i class="fab fa-twitter"></i></a>
    </div>
  <div class="legal-footer">
   
    <a href="pages/legal.php#conditions">Conditions d'utilisation</a>  
    <a href="pages/legal.php#politique">Politique de confidentialité</a>
</div>
    </footer>

    <script src="js/script.js"></script>
</body>
</html>