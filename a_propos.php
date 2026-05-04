<?php

// RÉCUPÉRATION DES STATISTIQUES RÉELLES

require_once '../config/database.php';

try {
    // Nombre d'étudiants
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM users");
    $total_etudiants = $stmt->fetch()['total'];
} catch(PDOException $e) {
    $total_etudiants = 0;
}

try {
    // Nombre de trajets
    $stmt = $pdo->query("SELECT COUNT(*) as total FROM trajets");
    $total_trajets = $stmt->fetch()['total'];
} catch(PDOException $e) {
    $total_trajets = 0;
}

try {
    // Taux de satisfaction
    $stmt = $pdo->query("SELECT AVG(note) as moyenne FROM evaluations");
    $moyenne = $stmt->fetch()['moyenne'];
    $satisfaction = $moyenne ? round(($moyenne / 5) * 100, 0) : 0;
} catch(PDOException $e) {
    $satisfaction = 0;
}

// Passer les données PHP vers JavaScript via une variable 
echo '<script>';
echo 'var statsReelles = {';
echo '    etudiants: ' . $total_etudiants . ',';
echo '    trajets: ' . $total_trajets . ',';
echo '    satisfaction: ' . $satisfaction . '';
echo '};';
echo '</script>';
?>
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>À propos - UIZ Way</title>
    <link rel="stylesheet" href="../css/a_propos.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <header>
        <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div>
        <nav class="menu">
            <ul id="dynamicNav">
            </ul>
        </nav>
    </header>

    <main>
        <div class="hero-section">
            <h1>À propos de <span> Taroudant UIZ Way</span></h1>
            <p id="roleMessage">La plateforme de covoiturage dédiée aux étudiants de Taroudant</p>
        </div>

        <div class="container">
            <div class="cards-grid">
                <div class="card">
                    <div class="card-icon"><i class="fas fa-graduation-cap"></i></div>
                    <h2>Notre Mission</h2>
                    <p>Faciliter les déplacements des étudiants de l'Université Ibn Zohr vers l'ENSIASD et la FPT de Taroudant.</p>
                </div>

                <div class="card">
                    <div class="card-icon"><i class="fas fa-hand-holding-heart"></i></div>
                    <h2>Nos Valeurs</h2>
                    <p>Solidarité, confiance, partage et respect au sein de la communauté étudiante.</p>
                </div>

                <div class="card">
                    <div class="card-icon"><i class="fas fa-chart-line"></i></div>
                    <h2>Nos Chiffres</h2>
                    <div class="stats">
                        <div class="stat">
                            <span class="stat-number" id="statEtudiants"><?php echo $total_etudiants; ?></span>
                            <span class="stat-label">Étudiants</span>
                        </div>
                        <div class="stat">
                            <span class="stat-number" id="statTrajets"><?php echo $total_trajets; ?></span>
                            <span class="stat-label">Trajets</span>
                        </div>
                        <div class="stat">
                            <span class="stat-number" id="statSatisfaction"><?php echo $satisfaction; ?>%</span>
                            <span class="stat-label">Satisfaction</span>
                        </div>
                    </div>
                </div>

                <div class="card full-width">
                    <div class="card-icon"><i class="fas fa-map-marker-alt"></i></div>
                    <h2>Notre Zone</h2>
                    <p>Taroudant Centre, Lastah, Hay El Mohammadi, ENSIASD, FPT, Agadir, Inezgane, Aït Melloul, Ouled Teima</p>
                </div>
            </div>
        </div>
        
        <button id="btnRetour" class="btn-retour"><i class="fas fa-arrow-left"></i> Retour à l'accueil</button>
    </main>

    <footer>
        <p>© 2026 Taroudant UIZ Way - Covoiturage Étudiants Taroudant (ENSIASD & FPT)</p>
    </footer>

    <script src="../js/a_propos.js"></script>
</body>
</html>