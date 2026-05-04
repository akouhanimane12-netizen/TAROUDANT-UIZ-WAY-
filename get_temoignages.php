<?php
//  Récupérer tous les témoignages publiés et afficher sur la page acceuil



header('Content-Type: application/json');


require_once '../config/database.php';

// Récupération de tous les témoignages du plus récent au plus ancien
$sql = "SELECT auteur, message, date_creation, avatar FROM temoignages ORDER BY date_creation DESC";
$stmt = $pdo->prepare($sql);
$stmt->execute();
$temoignages = $stmt->fetchAll();

echo json_encode(['status' => 'success', 'data' => $temoignages]);
?>