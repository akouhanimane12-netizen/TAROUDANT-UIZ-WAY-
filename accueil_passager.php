<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accueil Passager - UIZ Way</title>
    <link rel="stylesheet" href="../css/accueil.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
</head>
<body>

<header>
      <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div>
    <nav class="menu">
        <ul>
            <li><a href="accueil_passager.php" class="active">Accueil</a></li>
            <li><a href="a_propos.php?role=passager">À propos</a></li>
            <li><a href="mes_reservations.php">Mes réservations</a></li>
            
            <li><a href="messagerie_passager.php">Messages</a></li>
            
            <li><a href="#" id="logoutBtn">Déconnexion</a></li>
        </ul>
    </nav>
</header>

<div class="passager-container">
    <div class="passager-card">
        <h1 id="nomPassager">Bienvenue, Passager</h1>
        <p>Trouvez facilement un trajet avec d'autres étudiants de Taroudant<br>
        (ENSIASD & Faculté Polydisciplinaire - Université Ibn Zohr)</p>
    
        <button class="btn-primary" id="demandeBtn">
             Demander une course
        </button>
        
        
    </div>
</div>

<footer>
    <p>© 2026  Taroudant UIZ Way - Covoiturage Étudiants Taroudant (ENSIASD & FPT)</p>
</footer>

<script src="../js/accueil_passager.js"></script>
</body>
</html>