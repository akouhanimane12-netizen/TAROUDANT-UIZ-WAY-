<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Accueil Conducteur -  Taroudant UIZ Way</title>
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
            <li><a href="accueil_conducteur.php" class="active">Accueil</a></li>
            <li><a href="a_propos.php?role=conducteur">À propos</a></li>
            <li><a href="mes_trajets.php">Mes trajets</a></li>
            <li><a href="messagerie_conducteur.php">Messages</a></li>
            
            <li><a href="#" id="logoutBtn">Déconnexion</a></li>
        </ul>
    </nav>
</header>

<div class="conducteur-container">
    <div class="welcome-section">
        <h1 id="nomConducteur">Bienvenue, Conducteur</h1>
        <p>Publiez vos trajets pour aider les étudiants de Taroudant (ENSIASD & FPT)</p>
    </div>
    
    <div class="publish-card" >
        <h2> Publier un nouveau trajet</h2>
        <form id="publishForm">
            <div class="form-group">
                <input type="text" id="depart" name="depart" list="villes_taroudant" 
                       placeholder=" Point de départ" required>
            </div>

            <div class="form-group">
                <input type="text" id="arrivee" name="arrivee" list="villes_taroudant" 
                       placeholder=" Destination" required>
            </div>

            <div class="form-group">
                <input type="date" id="date_depart" name="date_depart" required>
            </div>

            <div class="form-group">
                <input type="time" id="heure_depart" name="heure_depart" required>
            </div>

            <div class="form-group">
                <input type="number" id="places_disponibles" name="places_disponibles" 
                       placeholder=" Nombre de places" min="1" required>
            </div>

            <div class="form-group">
                <input type="number" id="prix" name="prix" placeholder=" Prix par personne (DH)" 
                       step="0.5" min="0" required>
            </div>

            <button type="submit"> Publier le trajet</button>
        </form>
        <div id="message"></div>
    </div>
</div>

<datalist id="villes_taroudant">
    <option value="Taroudant Centre">
    <option value="Taroudant - Lastah">
    <option value="Taroudant - Hay El Mohammadi">
    <option value="ENSIASD Taroudant">
    <option value="Faculté Polydisciplinaire Taroudant (FPT)">
    <option value="Agadir">
    <option value="Inezgane">
    <option value="Aït Melloul">
    <option value="Ouled Teima">
</datalist>

<footer>
    <p>© 2026 Taroudant UIZ Way - Covoiturage Étudiants Taroudant (ENSIASD & FPT)</p>
    
</footer>

<script src="../js/accueil_conducteur.js"></script>

</body>
</html>