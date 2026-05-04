<?php
//Fournit toutes les statistiques pour le dashboard admin

session_start();
header('Content-Type: application/json');

// Vérifie si l'utilisateur connecté est bien l'administrateur (nom complet "ENSIASD Admin")
if (!isset($_SESSION['user_id']) || $_SESSION['user_nom'] != 'ENSIASD Admin') {
    echo json_encode(['status' => 'error', 'message' => 'Accès non autorisé']);
    exit;
}

require_once '../config/database.php';

$stats = array();

// Nombre total d'utilisateurs
$stmt = $pdo->query("SELECT COUNT(*) as total FROM users");
$stats['total_users'] = $stmt->fetch()['total'];

// Nombre de conducteurs
$stmt = $pdo->query("SELECT COUNT(*) as total FROM users WHERE role = 'conducteur'");
$stats['total_conducteurs'] = $stmt->fetch()['total'];

// Nombre de passagers
$stmt = $pdo->query("SELECT COUNT(*) as total FROM users WHERE role = 'passager'");
$stats['total_passagers'] = $stmt->fetch()['total'];

// Nombre total de trajets
$stmt = $pdo->query("SELECT COUNT(*) as total FROM trajets");
$stats['total_trajets'] = $stmt->fetch()['total'];

// Nombre de trajets actifs
$stmt = $pdo->query("SELECT COUNT(*) as total FROM trajets WHERE statut = 'actif'");
$stats['total_trajets_actifs'] = $stmt->fetch()['total'];

// Nombre total de réservations
$stmt = $pdo->query("SELECT COUNT(*) as total FROM reservations");
$stats['total_reservations'] = $stmt->fetch()['total'];

// Nombre total de messages
$stmt = $pdo->query("SELECT COUNT(*) as total FROM messages");
$stats['total_messages'] = $stmt->fetch()['total'];

// Données pour le graphique des inscriptions 6 derniers mois
$stmt = $pdo->query("SELECT DATE_FORMAT(created_at, '%Y-%m') as mois, COUNT(*) as total FROM users GROUP BY mois ORDER BY mois ASC LIMIT 6");
$inscriptions = $stmt->fetchAll();

$labels = array();
$data = array();
foreach ($inscriptions as $ins) {
    $labels[] = $ins['mois'];
    $data[] = $ins['total'];
}
$stats['labels'] = array_reverse($labels);
$stats['inscriptions_data'] = array_reverse($data);

// Derniers utilisateurs inscrits
$stmt = $pdo->query("SELECT id, nom, prenom, email, role, DATE_FORMAT(created_at, '%d/%m/%Y') as date_inscription FROM users ORDER BY created_at DESC LIMIT 5");
$derniers_utilisateurs = $stmt->fetchAll();

// Derniers trajets publiés
$stmt = $pdo->query("SELECT t.id, t.depart, t.arrivee, DATE_FORMAT(t.date_depart, '%d/%m/%Y') as date_depart, u.nom, u.prenom FROM trajets t JOIN users u ON t.conducteur_id = u.id ORDER BY t.created_at DESC LIMIT 5");
$derniers_trajets = $stmt->fetchAll();

echo json_encode([
    'status' => 'success',
    'stats' => $stats,
    'derniers_utilisateurs' => $derniers_utilisateurs,
    'derniers_trajets' => $derniers_trajets
]);
?>