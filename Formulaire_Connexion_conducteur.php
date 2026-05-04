<?php
// Vérifie si on vient de la page d'accueil pour rediriger vers admin
$redirect = isset($_GET['redirect']) ? $_GET['redirect'] : '';
?>

<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../css/formulaire.css">
    <title>Connexion Conducteur</title>
</head>
<body class="form">
    <section>
    <div class="welcome-panel">
        <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div>
        <h2>Bienvenue conducteur! </h2>
        <p>Pas encore de compte ?</p>
        <a href="Formulaire_inscription_Chauffeur.php" class="register-btn">S'inscrire</a>
    </div>
    <form id="loginConducteurForm">
    <input type="hidden" name="redirect" id="redirect" value="<?php echo $redirect; ?>">
    <input type="text" id="email" name="email" placeholder="Login (ENSIASD)" maxlength="100" required>
    <input type="password" id="password" name="password" placeholder="Mot de passe" maxlength="50" required>
    <input type="hidden" name="role" value="conducteur">
    <input type="submit" value="Se connecter">
</form>
    </section>
    <footer><p>&copy; 2026  Taroudant UIZ Way</p></footer>
    <script src="../js/login_conducteur.js"></script>
</body>
</html>