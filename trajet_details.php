<?php
//Récupérer les détails d'un trajet spécifique


// Indique que la réponse sera en JSON
header('Content-Type: application/json');

// Inclusion de la connexion PDO
require_once '../config/database.php';

// Récupère l'ID du trajet
$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'ID manquant']);
    exit;
}

// Récupération des détails
$stmt = $pdo->prepare("SELECT * FROM trajets WHERE id = ?");
$stmt->execute([$id]);
$trajet = $stmt->fetch();

if ($trajet) {
    echo json_encode(['status' => 'success', 'trajet' => $trajet]);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Trajet non trouvé']);
}
?>