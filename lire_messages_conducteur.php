<?php

//  Lire les messages d'une conversation (conducteur)


session_start();


header('Content-Type: application/json');


require_once '../config/database.php';

// Vérifie que l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Non connecté']);
    exit;
}

$user_id = $_SESSION['user_id'];
$trajet_id = isset($_GET['trajet_id']) ? (int)$_GET['trajet_id'] : 0;
$autre_id = isset($_GET['autre_id']) ? (int)$_GET['autre_id'] : 0;

if ($trajet_id <= 0 || $autre_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Paramètres manquants']);
    exit;
}

// Récupération des messages
$sql = "SELECT m.*, u.nom, u.prenom 
        FROM messages m
        JOIN users u ON m.expediteur_id = u.id
        WHERE m.trajet_id = ? 
          AND ((m.expediteur_id = ? AND m.destinataire_id = ?) 
            OR (m.expediteur_id = ? AND m.destinataire_id = ?))
        ORDER BY m.created_at ASC";

$stmt = $pdo->prepare($sql);
$stmt->execute([$trajet_id, $user_id, $autre_id, $autre_id, $user_id]);
$messages = $stmt->fetchAll();

echo json_encode(['status' => 'success', 'data' => $messages]);
?>