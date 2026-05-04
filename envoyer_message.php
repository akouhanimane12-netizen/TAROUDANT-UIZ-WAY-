<?php
// Envoyer un message entre conducteur et passager

session_start();


header('Content-Type: application/json');

require_once '../config/database.php';

// Vérifie que l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Non connecté']);
    exit;
}

$expediteur_id = $_SESSION['user_id'];
$destinataire_id = isset($_POST['destinataire_id']) ? (int)$_POST['destinataire_id'] : 0;
$trajet_id = isset($_POST['trajet_id']) ? (int)$_POST['trajet_id'] : 0;
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

// Validation
if ($destinataire_id <= 0 || $trajet_id <= 0 || empty($message)) {
    echo json_encode(['status' => 'error', 'message' => 'Données manquantes']);
    exit;
}

// Vérifie que les deux utilisateurs sont liés à ce trajet (réservation)
$verifier = $pdo->prepare("SELECT 1 FROM reservations 
                           WHERE trajet_id = ? 
                             AND passager_id IN (?, ?)
                             AND statut = 'confirmee'");
$verifier->execute([$trajet_id, $expediteur_id, $destinataire_id]);

if ($verifier->rowCount() == 0) {
    echo json_encode(['status' => 'error', 'message' => 'Aucune réservation trouvée pour ce trajet']);
    exit;
}

// Insertion du message
$insert = $pdo->prepare("INSERT INTO messages (expediteur_id, destinataire_id, trajet_id, message, created_at) 
                         VALUES (?, ?, ?, ?, NOW())");

if ($insert->execute([$expediteur_id, $destinataire_id, $trajet_id, $message])) {
    echo json_encode(['status' => 'success', 'message' => 'Message envoyé']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de l\'envoi']);
}
?>