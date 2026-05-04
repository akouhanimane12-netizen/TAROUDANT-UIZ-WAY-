<?php

//  Récupérer la liste des conversations d'un utilisateur

// Démarre la session
session_start();


header('Content-Type: application/json');


require_once '../config/database.php';

// Vérifie que l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Non connecté']);
    exit;
}

$user_id = $_SESSION['user_id'];

// Récupère toutes les conversations de l'utilisateur
$sql = "
    SELECT DISTINCT 
        t.id AS trajet_id,
        CONCAT(t.depart, ' → ', t.arrivee, ' (', DATE_FORMAT(t.date_depart, '%d/%m/%Y'), ')') AS trajet_info,
        CASE 
            WHEN t.conducteur_id = ? THEN r.passager_id
            ELSE t.conducteur_id
        END AS autre_id,
        CASE 
            WHEN t.conducteur_id = ? THEN CONCAT(u2.prenom, ' ', u2.nom)
            ELSE CONCAT(u1.prenom, ' ', u1.nom)
        END AS autre_nom,
        (SELECT message FROM messages 
         WHERE trajet_id = t.id 
           AND ((expediteur_id = ? AND destinataire_id = autre_id) 
             OR (expediteur_id = autre_id AND destinataire_id = ?))
         ORDER BY created_at DESC LIMIT 1) AS dernier_message
    FROM reservations r
    JOIN trajets t ON r.trajet_id = t.id
    JOIN users u1 ON t.conducteur_id = u1.id
    JOIN users u2 ON r.passager_id = u2.id
    WHERE (t.conducteur_id = ? OR r.passager_id = ?)
";

$stmt = $pdo->prepare($sql);
$stmt->execute([$user_id, $user_id, $user_id, $user_id, $user_id, $user_id]);
$conversations = $stmt->fetchAll();

// Ajoute un message par défaut si aucun message
foreach ($conversations as $i => $c) {
    if (empty($c['dernier_message'])) {
        $conversations[$i]['dernier_message'] = 'Aucun message';
    }
}

echo json_encode(['status' => 'success', 'data' => $conversations]);
?>