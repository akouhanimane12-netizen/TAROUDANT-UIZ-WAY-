<?php
// Enregistre une réservation pour un passager


session_start();
header('Content-Type: application/json');
require_once '../config/database.php';

// Récupère l'ID du trajet et du passager
$trajet_id = isset($_POST['trajet_id']) ? (int)$_POST['trajet_id'] : 0;
$passager_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : (isset($_POST['passager_id']) ? (int)$_POST['passager_id'] : 0);

if ($trajet_id <= 0 || $passager_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Donnees manquantes']);
    exit;
}

// cette partie por la  VÉRIFICATION DES PLACES DISPONIBLES 

// Compter les réservations déjà confirmées pour ce trajet
$stmt = $pdo->prepare("SELECT COUNT(*) as total_reservations FROM reservations WHERE trajet_id = ? AND statut = 'confirmee'");
$stmt->execute([$trajet_id]);
$total_reservations = $stmt->fetch()['total_reservations'];

//  Récupérer le nombre total de places disponibles du trajet
$stmt = $pdo->prepare("SELECT places_disponibles FROM trajets WHERE id = ?");
$stmt->execute([$trajet_id]);
$trajet = $stmt->fetch();

if (!$trajet) {
    echo json_encode(['status' => 'error', 'message' => 'Trajet inexistant']);
    exit;
}

$places_totales = $trajet['places_disponibles'];
$places_restantes = $places_totales - $total_reservations;

//  Vérifier s'il reste des places
if ($places_restantes <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Desole, ce trajet est complet. Plus de places disponibles.']);
    exit;
}

// Vérifier si le passager a déjà réservé ce trajet
$stmt = $pdo->prepare("SELECT id FROM reservations WHERE trajet_id = ? AND passager_id = ? AND statut = 'confirmee'");
$stmt->execute([$trajet_id, $passager_id]);

if ($stmt->fetch()) {
    echo json_encode(['status' => 'error', 'message' => 'Vous avez deja reserve ce trajet']);
    exit;
}

// RÉSERVER on cas de la premier fois avec place disponible 
$insert = $pdo->prepare("INSERT INTO reservations (trajet_id, passager_id, statut) VALUES (?, ?, 'confirmee')");

if ($insert->execute([$trajet_id, $passager_id])) {
    echo json_encode(['status' => 'success', 'message' => 'Reservation confirmee ! Places restantes: ' . ($places_restantes - 1)]);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de la reservation']);
}
?>