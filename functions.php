<?php
//Fonctions utilitaires réutilisables


//  LoggedIn() pour Vérifie si un utilisateur est connecté
function isLoggedIn() {
    return isset($_SESSION['user_id']);
}

// Vérifie si l'utilisateur connecté est un conducteur
function isConducteur() {
    return isset($_SESSION['user_role']) && $_SESSION['user_role'] === 'conducteur';
}

// Vérifie si l'utilisateur connecté est un passager
function isPassager() {
    return isset($_SESSION['user_role']) && $_SESSION['user_role'] === 'passager';
}

// Nettoie une chaîne pour éviter les attaques XSS
function sanitize($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

// Envoie une réponse JSON au navigateur
function jsonResponse($success, $message, $data = null) {
    echo json_encode([
        'status' => $success ? 'success' : 'error',
        'message' => $message,
        'data' => $data
    ]);
    exit;
}
?>