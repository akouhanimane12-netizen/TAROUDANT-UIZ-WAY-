<?php
// Évaluer un passager (par un conducteur)



session_start();


header('Content-Type: application/json');

require_once '../config/database.php';

// Vérifie que l'utilisateur est connecté
if (!isset($_SESSION['user_id'])) {
    echo json_encode(['status' => 'error', 'message' => 'Non connecté']);
    exit;
}

$conducteur_id = $_SESSION['user_id'];

// Récupération des paramètres (GET ou POST)
$passager_id = isset($_GET['passager_id']) ? (int)$_GET['passager_id'] : (isset($_POST['passager_id']) ? (int)$_POST['passager_id'] : 0);
$trajet_id = isset($_GET['trajet_id']) ? (int)$_GET['trajet_id'] : (isset($_POST['trajet_id']) ? (int)$_POST['trajet_id'] : 0);
$note = isset($_GET['note']) ? (int)$_GET['note'] : (isset($_POST['note']) ? (int)$_POST['note'] : 0);
$commentaire = isset($_GET['commentaire']) ? trim($_GET['commentaire']) : (isset($_POST['commentaire']) ? trim($_POST['commentaire']) : '');

// Validation des donnes 
if ($passager_id <= 0 || $trajet_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Données invalides']);
    exit;
}

if ($note < 1 || $note > 5) {
    echo json_encode(['status' => 'error', 'message' => 'Note invalide (1 à 5)']);
    exit;
}

// Vérifie que le passager a bien réservé ce trajet
$verifier = $pdo->prepare("SELECT id FROM reservations WHERE trajet_id = ? AND passager_id = ? AND statut = 'confirmee' LIMIT 1");
$verifier->execute([$trajet_id, $passager_id]);

if ($verifier->rowCount() == 0) {
    echo json_encode(['status' => 'error', 'message' => 'Aucune réservation trouvée']);
    exit;
}

// Vérifie si il ya des donnes  doublon
$verifierDoublon = $pdo->prepare("SELECT id FROM evaluations WHERE trajet_id = ? AND evaluateur_id = ? AND evalue_id = ? LIMIT 1");
$verifierDoublon->execute([$trajet_id, $conducteur_id, $passager_id]);

if ($verifierDoublon->fetch()) {
    echo json_encode(['status' => 'error', 'message' => 'Vous avez déjà évalué ce passager']);
    exit;
}

// Insertion de evaluation entre par user 
$insert = $pdo->prepare("INSERT INTO evaluations (trajet_id, evaluateur_id, evalue_id, role_evaluateur, note, commentaire, created_at) 
                         VALUES (?, ?, ?, 'conducteur', ?, ?, NOW())");

if ($insert->execute([$trajet_id, $conducteur_id, $passager_id, $note, $commentaire])) {
    echo json_encode(['status' => 'success', 'message' => 'Passager évalué avec succès']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de l\'évaluation']);
}
?>