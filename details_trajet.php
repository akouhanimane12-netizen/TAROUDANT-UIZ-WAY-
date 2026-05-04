<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Détails du trajet - UIZ Way</title>
    <link rel="stylesheet" href="../css/details_trajet.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body>
    <div class="details-container">
        <div class="details-card">
            <div class="details-header">
                <i class="fas fa-info-circle"></i>
                <h1>Détails du trajet</h1>
            </div>
            <div id="details" class="details-content">
                <div class="loading"><i class="fas fa-spinner fa-spin"></i> Chargement...</div>
            </div>
            <button id="btnRetour" class="btn-retour">
                <i class="fas fa-arrow-left"></i> Retour à mes trajets
            </button>
        </div>
    </div>
    <script src="../js/details_trajet.js"></script>
</body>
</html>