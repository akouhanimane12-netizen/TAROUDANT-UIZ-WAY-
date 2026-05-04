<?php
// Rechercher des trajets (départ, arrivée, date)

header('Content-Type: application/json');
require_once '../config/database.php';

// Récupération des paramètres
$depart = isset($_GET['depart']) ? trim($_GET['depart']) : '';
$arrivee = isset($_GET['arrivee']) ? trim($_GET['arrivee']) : '';
$date = isset($_GET['date_depart']) ? trim($_GET['date_depart']) : '';

// Construction de la requête SQL
$sql = "SELECT t.*, u.nom, u.prenom, u.telephone, u.etablissement
        FROM trajets t
        JOIN users u ON t.conducteur_id = u.id
        WHERE t.statut = 'actif' 
        AND t.places_disponibles > 0";

$params = array();

if (!empty($depart)) {
    $sql .= " AND t.depart LIKE ?";
    $params[] = "%$depart%";
}

if (!empty($arrivee)) {
    $sql .= " AND t.arrivee LIKE ?";
    $params[] = "%$arrivee%";
}

if (!empty($date)) {
    $sql .= " AND t.date_depart = ?";
    $params[] = $date;
}

$sql .= " ORDER BY t.date_depart ASC";

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$trajets = $stmt->fetchAll();

// Vérifier si des trajets ont été trouvés
if (count($trajets) > 0) {
    echo json_encode(['status' => 'success', 'data' => $trajets]);
} else {
    echo json_encode(['status' => 'success', 'data' => [], 'message' => 'Aucun trajet trouve']);
}
?>