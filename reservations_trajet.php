<?php
//Récupérer les réservations d'un trajet (pour conducteur)



// Indique que la réponse sera en JSON
header('Content-Type: application/json');

// Inclusion de la connexion PDO
require_once '../config/database.php';

// Récupère l'ID du trajet
$trajet_id = isset($_GET['trajet_id']) ? (int)$_GET['trajet_id'] : 0;

if ($trajet_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'ID trajet manquant']);
    exit;
}

// Récupération des réservations du trajet
$sql = "
    SELECT 
        r.*,
        u.nom, u.prenom, u.telephone, u.etablissement
    FROM reservations r
    JOIN users u ON r.passager_id = u.id
    WHERE r.trajet_id = ?
    ORDER BY r.created_at DESC
";

$stmt = $pdo->prepare($sql);
$stmt->execute([$trajet_id]);
$reservations = $stmt->fetchAll();

echo json_encode(['status' => 'success', 'data' => $reservations]);
?>