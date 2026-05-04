<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../css/formulaire.css">
    <title>Inscription Passager</title>
</head>
<body class="form">
<section>
    <div class="welcome-panel">
        <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div> 
        <h1>Bienvenue !</h1>
        <p>Déjà un compte ?</p>
        <a href="formulaire_connexion_passager.php" class="register-btn">Se connecter</a>
    </div>
    <form id="inscriptionPassagerForm">
        <input type="text"     id="nom"       name="nom"             maxlength="50"  placeholder="Nom"        required>
        <input type="text"     id="prenom"    name="prenom"          maxlength="50"  placeholder="Prénom"     required>
        <input type="text"    id="email"     name="email"           maxlength="100" placeholder="Adresse Email" required>
        <input type="tel"      id="telephone" name="telephone"       maxlength="15"  placeholder="Numéro de téléphone" required>
        <input type="password" id="password"  name="password"        maxlength="50"  placeholder="Mot de passe" required>
        <input type="password" id="confirm"   name="password_confirm" maxlength="50" placeholder="Confirmer mot de passe" required>
        <select id="etablissement" name="etablissement">
            <option value="ENSIASD">ENSIASD</option>
            <option value="FPT">FPT</option>
        </select>
        <input type="submit" value="Créer un compte">
    </form>
</section>
<footer><p>&copy; 2026 UIZ Way</p></footer>
<script src="../js/inscription_passager.js"></script>
</body>
</html>