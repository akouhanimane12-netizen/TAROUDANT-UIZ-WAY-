<?php
// Inscrire un nouvel utilisateur


header('Content-Type: application/json');

require_once '../config/database.php';

// Vérifie que la requête est en POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Méthode non autorisée']);
    exit;
}

// Récupération des données du formulaire
$nom = isset($_POST['nom']) ? trim($_POST['nom']) : '';
$prenom = isset($_POST['prenom']) ? trim($_POST['prenom']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$telephone = isset($_POST['telephone']) ? trim($_POST['telephone']) : '';
$password = isset($_POST['password']) ? $_POST['password'] : '';
$etablissement = isset($_POST['etablissement']) ? trim($_POST['etablissement']) : 'ENSIASD';
$role = isset($_POST['role']) ? trim($_POST['role']) : 'passager';

// Validation des champs obligatoires
if (empty($nom) || empty($prenom) || empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Nom, prénom, email et mot de passe requis']);
    exit;
}

// Vérifie si l'email existe déjà
$verifier = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$verifier->execute([$email]);

if ($verifier->fetch()) {
    echo json_encode(['status' => 'error', 'message' => 'Cet email est déjà utilisé']);
    exit;
}

// Hachage du mot de passe avec password_hash()
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Insertion du nouvel utilisateur
$sql = "INSERT INTO users (nom, prenom, email, telephone, password, etablissement, role) 
        VALUES (?, ?, ?, ?, ?, ?, ?)";
$stmt = $pdo->prepare($sql);
$resultat = $stmt->execute([$nom, $prenom, $email, $telephone, $hashedPassword, $etablissement, $role]);

if ($resultat) {
    echo json_encode(['status' => 'success', 'message' => 'Inscription réussie. Connectez-vous.']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de l\'inscription']);
}
?>