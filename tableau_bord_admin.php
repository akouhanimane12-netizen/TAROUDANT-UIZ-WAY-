<?php
// ============================================
// FICHIER: pages/tableau_bord_admin.php
// RÔLE : Dashboard administrateur - Structure HTML
// ACCÈS : Uniquement les admins (nom = ENSIASD Admin)
// ============================================

session_start();

if (!isset($_SESSION['user_id']) || $_SESSION['user_nom'] != 'ENSIASD Admin') {
    header('Location: Formulaire_Connexion_conducteur.php?redirect=admin');
    exit;
}

require_once '../config/database.php';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tableau de bord - Taroudant Way</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../css/tableau_bord_admin_style.css">
</head>
<body>
    <div class="container-fluid">
        <div class="row">
            <!-- Barre latérale gauche -->
            <div class="col-md-2 p-0 barre-laterale">
                <div class="p-3 text-center">
                   <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div>
                    <h5 class="mt-2">Taroudant Way</h5>
                    <p class="small">Administrateur</p>
                </div>
                <nav class="nav flex-column px-2">
                    <a href="#" class="nav-link active" id="lien-dashboard">
                        <i class="fas fa-tachometer-alt"></i> Tableau de bord
                    </a>
                    <a href="#" class="nav-link" id="lien-utilisateurs">
                        <i class="fas fa-users"></i> Utilisateurs
                    </a>
                    <a href="#" class="nav-link" id="lien-trajets">
                        <i class="fas fa-car"></i> Trajets
                    </a>
                    <a href="#" class="nav-link" id="lien-reservations">
                        <i class="fas fa-bookmark"></i> Réservations
                    </a>
                    <a href="#" class="nav-link" id="lien-messages">
                        <i class="fas fa-envelope"></i> Messages
                    </a>
                    <hr style="background: rgba(255,255,255,0.3);">
                    <div class="px-2">
                        <a href="accueil_conducteur.php" class="btn bouton-retour">
                            <i class="fas fa-arrow-left"></i> Accueil conducteur
                        </a>
                        <button onclick="deconnecter()" class="btn bouton-deconnexion mt-2">
                            <i class="fas fa-sign-out-alt"></i> Déconnexion
                        </button>
                    </div>
                </nav>
            </div>

            <!-- Contenu principal -->
            <div class="col-md-10 p-4 contenu-principal">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h2><i class="fas fa-tachometer-alt"></i> Tableau de bord</h2>
                    <div>
                        <span class="badge bg-primary">Admin: <?php echo htmlspecialchars($_SESSION['user_nom']); ?></span>
                    </div>
                </div>

                <div id="zone-dashboard">
                    <!-- Les cartes statistiques et tableaux seront chargés par JavaScript -->
                </div>
            </div>
        </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
    <script src="../js/tableau_bord_admin_script.js"></script>
</body>
</html>