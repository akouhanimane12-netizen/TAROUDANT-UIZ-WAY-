<?php
// Évaluer un conducteur (par un passager)



session_start();


header('Content-Type: application/json');


require_once '../config/database.php';

// Vérifie que l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Non connecté']);
    exit;
}

$passager_id = $_SESSION['user_id'];
$conducteur_id = isset($_POST['conducteur_id']) ? (int)$_POST['conducteur_id'] : 0;
$trajet_id = isset($_POST['trajet_id']) ? (int)$_POST['trajet_id'] : 0;
$note = isset($_POST['note']) ? (int)$_POST['note'] : 0;
$commentaire = isset($_POST['commentaire']) ? trim($_POST['commentaire']) : '';

// Validation des données
if ($conducteur_id <= 0 || $trajet_id <= 0 || $note < 1 || $note > 5) {
    echo json_encode(['status' => 'error', 'message' => 'Données invalides']);
    exit;
}

// Vérifie que le passager a bien réservé ce trajet
$verifier = $pdo->prepare("SELECT id FROM reservations WHERE trajet_id = ? AND passager_id = ? AND statut = 'confirmee' LIMIT 1");
$verifier->execute([$trajet_id, $passager_id]);

if ($verifier->rowCount() == 0) {
    echo json_encode(['status' => 'error', 'message' => 'Aucune réservation trouvée pour ce trajet']);
    exit;
}

// Vérifie si une évaluation existe déjà
$verifierDoublon = $pdo->prepare("SELECT id FROM evaluations WHERE trajet_id = ? AND evaluateur_id = ? AND evalue_id = ? LIMIT 1");
$verifierDoublon->execute([$trajet_id, $passager_id, $conducteur_id]);

if ($verifierDoublon->fetch()) {
    echo json_encode(['status' => 'error', 'message' => 'Vous avez déjà évalué ce conducteur']);
    exit;
}

// Insertion de l'évaluation
$insert = $pdo->prepare("INSERT INTO evaluations (trajet_id, evaluateur_id, evalue_id, role_evaluateur, note, commentaire, created_at) 
                         VALUES (?, ?, ?, 'passager', ?, ?, NOW())");

if ($insert->execute([$trajet_id, $passager_id, $conducteur_id, $note, $commentaire])) {
    echo json_encode(['status' => 'success', 'message' => 'Conducteur évalué avec succès']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de l\'évaluation']);
}
?>