<?php

// Publier un nouveau trajet (conducteur uniquement)


// Démarre la session
session_start();


header('Content-Type: application/json');

// Inclusion de la connexion PDO
require_once '../config/database.php';

// Récupère l'ID du conducteur soit session ou POST
$conducteur_id = isset($_SESSION['user_id']) ? $_SESSION['user_id'] : (isset($_POST['conducteur_id']) ? (int)$_POST['conducteur_id'] : 0);

// Vérifie que le conducteur est identifié
if ($conducteur_id <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Utilisateur non identifié']);
    exit;
}

// Vérifie que l'utilisateur a bien le rôle conducteur
$verifierRole = $pdo->prepare("SELECT role FROM users WHERE id = ?");
$verifierRole->execute([$conducteur_id]);
$user = $verifierRole->fetch();

if (!$user || $user['role'] !== 'conducteur') {
    echo json_encode(['status' => 'error', 'message' => 'Accès réservé aux conducteurs']);
    exit;
}

// Récupération des données du formulaire
$depart = isset($_POST['depart']) ? trim($_POST['depart']) : '';
$arrivee = isset($_POST['arrivee']) ? trim($_POST['arrivee']) : '';
$date_depart = isset($_POST['date_depart']) ? trim($_POST['date_depart']) : '';
$heure_depart = isset($_POST['heure_depart']) ? trim($_POST['heure_depart']) : '';
$places = isset($_POST['places_disponibles']) ? (int)$_POST['places_disponibles'] : 0;
$prix = isset($_POST['prix']) ? (float)$_POST['prix'] : 0;

// Validation des champs
if (empty($depart) || empty($arrivee) || empty($date_depart) || empty($heure_depart) || $places <= 0) {
    echo json_encode(['status' => 'error', 'message' => 'Tous les champs sont requis']);
    exit;
}

// Insertion du trajet
$sql = "INSERT INTO trajets (conducteur_id, depart, arrivee, date_depart, heure_depart, places_disponibles, prix, statut)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'actif')";
$stmt = $pdo->prepare($sql);
$resultat = $stmt->execute([$conducteur_id, $depart, $arrivee, $date_depart, $heure_depart, $places, $prix]);

if ($resultat) {
    echo json_encode(['status' => 'success', 'message' => 'Trajet publié avec succès']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Erreur lors de la publication']);
}
?>