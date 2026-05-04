<?php

session_start();


header('Content-Type: application/json');


require_once '../config/database.php';

// Vérifie que la requête est de type POST 
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Méthode non autorisée']);
    exit;
}

// Récupère et nettoie les données du formulaire
$login = isset($_POST['email']) ? trim($_POST['email']) : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';
$role = isset($_POST['role']) ? trim($_POST['role']) : '';

// Vérifie que les champs obligatoires ne sont pas vides
if (empty($login) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Email et mot de passe requis']);
    exit;
}

try {
    // Prépare une requête SQL sécurisée 
    $stmt = $pdo->prepare("SELECT id, nom, prenom, role, password FROM users WHERE (email = ? OR nom = ?) AND role = ? LIMIT 1");
    $stmt->execute([$login, $login, $role]);
    $user = $stmt->fetch();

    // Vérifie l'existence de l'utilisateur et la validité du mot de passe
    if (!$user || !password_verify($password, $user['password'])) {
        echo json_encode(['status' => 'error', 'message' => 'Email ou mot de passe incorrect']);
        exit;
    }

    // Stocke les informations utilisateur dans la session
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_nom'] = $user['nom'] . ' ' . $user['prenom'];
    $_SESSION['user_role'] = $user['role'];

    // Prépare la réponse JSON
    $response = [
        'status' => 'success',
        'user_id' => $user['id'],
        'user_nom' => $user['nom'] . ' ' . $user['prenom'],
        'user_role' => $user['role'],
        'message' => 'Connexion réussie'
    ];

    // Redirige selon le rôle (admin ou conducteur)
    if ($user['nom'] == 'ENSIASD') {
        $response['redirect'] = 'tableau_bord_admin.php';
    } else {
        $response['redirect'] = 'accueil_conducteur.php';
    }

    // Envoie la réponse au client
    echo json_encode($response);

} catch (PDOException $e) {
    // Gère les erreurs de base de données
    echo json_encode(['status' => 'error', 'message' => 'Erreur base de données']);
}
?>