<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Demande de Course - UIZ Way</title>
    <link rel="stylesheet" href="../css/formulaire.css">
</head>
<body>

<section>
    <!-- Panneau de bienvenue -->
    <div class="welcome-panel">
        <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div> 
        <h1>Bienvenue !</h1>
        <p >Recherche un trajet entre étudiants  de Taroudant</p>
        <a href="accueil_passager.php" class="register-btn">Retour à l'accueil</a>
    </div>

    <!-- Formulaire de recherche -->
    <form id="searchForm">
        <h2>Rechercher un trajet</h2>

        <input type="text" id="depart" list="villes_taroudant" 
               placeholder="Point de départ (ex: Taroudant Centre)" required>

        <input type="text" id="arrivee" list="villes_taroudant" 
               placeholder="Destination (ex: ENSIASD Taroudant)" required>

        <input type="date" id="date_depart">

        <select id="etablissement">
            <option value="">Tous les établissements</option>
            <option value="ENSIASD">ENSIASD Taroudant</option>
            <option value="FPT">Faculté Polydisciplinaire (FPT)</option>
        </select>

        <button type="submit"> Rechercher des trajets</button>
    </form>

    <!-- Zone des résultats -->
    <div id="resultats" class="resultats"></div>
</section>

<!-- Datalist pour suggestions de villes Taroudant -->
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

<script src="../js/demande_course.js"></script>
</body>
</html>