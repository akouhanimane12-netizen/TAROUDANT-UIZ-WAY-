<?php
// Récupérer tous les trajets d'un conducteur


// Indique que la réponse sera en JSON
header('Content-Type: application/json');


require_once '../config/database.php';

// Récupère l'ID du conducteur
$conducteur_id = isset($_GET['conducteur_id']) ? (int)$_GET['conducteur_id'] : 0;

if ($conducteur_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'ID conducteur manquant']);
    exit;
}

// Requête pour récupérer les trajets avec le nombre de réservations
$sql = "SELECT t.*, COUNT(r.id) as reservations_count
        FROM trajets t
        LEFT JOIN reservations r ON t.id = r.trajet_id AND r.statut != 'annulee'
        WHERE t.conducteur_id = ?
        GROUP BY t.id
        ORDER BY t.date_depart DESC";

$stmt = $pdo->prepare($sql);
$stmt->execute([$conducteur_id]);
$trajets = $stmt->fetchAll();

echo json_encode(['status' => 'success', 'data' => $trajets]);
?>