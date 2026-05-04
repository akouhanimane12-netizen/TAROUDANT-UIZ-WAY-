<?php
// Déconnecter l'utilisateur et détruire la session


// Démarre la session
session_start();

// Détruit toutes les données de session
session_destroy();

// Redirige vers la page d'accueil
header('Location: ../index.php');
exit;
?>