<?php
//Ajouter un témoignage (avis) d'un utilisateur



header('Content-Type: application/json');


require_once '../config/database.php';

// Récupération des données
$nom = isset($_POST['nom']) ? trim($_POST['nom']) : '';
$prenom = isset($_POST['prenom']) ? trim($_POST['prenom']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

// Validation des champs
if (empty($nom) || empty($prenom) || empty($message)) {
    echo json_encode(['status' => 'error', 'message' => 'Tous les champs sont requis']);
    exit;
}

// Concaténation du nom complet
$auteur = $prenom . ' ' . $nom;

// image par défaut de le nouveau  user qui va commentee
$avatar = 'image/personne_commente.png';

// Insertion du témoignage
$sql = "INSERT INTO temoignages (auteur, message, avatar, date_creation) VALUES (?, ?, ?, NOW())";
$stmt = $pdo->prepare($sql);
$resultat = $stmt->execute([$auteur, $message, $avatar]);

if ($resultat) {
    echo json_encode(['status' => 'success', 'message' => 'Merci pour votre témoignage !']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de l\'enregistrement']);
}
?>