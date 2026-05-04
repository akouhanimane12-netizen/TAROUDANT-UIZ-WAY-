<?php
//  Récupérer toutes les réservations d'un passager


// Indique que la réponse sera en JSON
header('Content-Type: application/json');

// Inclusion de la connexion PDO
require_once '../config/database.php';

// Récupère l'ID du passager
$passager_id = isset($_GET['user_id']) ? (int)$_GET['user_id'] : 0;

if ($passager_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'ID utilisateur manquant']);
    exit;
}

// Requête pour récupérer les réservations du passager
$sql = "SELECT 
            r.id as reservation_id,
            r.trajet_id,
            r.statut as statut_reservation,
            r.created_at as date_reservation,
            t.depart,
            t.arrivee,
            t.date_depart,
            t.heure_depart,
            t.prix,
            t.statut as statut_trajet,
            u.id as conducteur_id,
            u.nom,
            u.prenom,
            u.telephone,
            (SELECT COUNT(*) FROM evaluations 
             WHERE trajet_id = t.id 
               AND evaluateur_id = ? 
               AND evalue_id = u.id) as deja_note
        FROM reservations r
        JOIN trajets t ON r.trajet_id = t.id
        JOIN users u ON t.conducteur_id = u.id
        WHERE r.passager_id = ?
        ORDER BY t.date_depart DESC";

$stmt = $pdo->prepare($sql);
$stmt->execute([$passager_id, $passager_id]);
$reservations = $stmt->fetchAll();

// Ajoute un indicateur pour savoir si déjà noté
foreach ($reservations as $i => $r) {
    $reservations[$i]['deja_note'] = ($r['deja_note'] > 0) ? 1 : 0;
}

echo json_encode(['status' => 'success', 'data' => $reservations]);
?>