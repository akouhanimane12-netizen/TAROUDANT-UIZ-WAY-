<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Messagerie - Passager</title>
    <link rel="stylesheet" href="../css/global.css">
    <link rel="stylesheet" href="../css/messagerie.css">
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
</head>
<body>
    <header>
       <div class="logo1">
            <img src="../image/ge-removebg-preview.png" alt="UIZ Way">
        </div>
        <nav class="menu">
            <ul>
                <li><a href="accueil_passager.php">Accueil</a></li>
                <li><a href="a_propos.php?role=passager">À propos</a></li>
                <li><a href="mes_reservations.php">Mes réservations</a></li>
                <li><a href="messagerie_passager.php" class="active">Messages</a></li>
                <li><a href="#" id="logoutBtn">Déconnexion</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <h1>📩 Messagerie (espace passager)</h1>
        
        <div class="messagerie-layout">
            <!-- Liste des conversations -->
            <div class="conversations-sidebar">
                <h3>Conversations</h3>
                <div id="conversationsList" class="conversations-list">
                    <p>Chargement des conversations...</p>
                </div>
            </div>
            
            <!-- Zone de chat -->
            <div id="chatArea" class="chat-area" style="display: none;">
                <div class="chat-header">
                    <h3 id="chatAvec">Discussion avec</h3>
                </div>
                <div id="messagesList" class="messages-list">
                    <p>Sélectionnez une conversation</p>
                </div>
                <div class="message-input">
                    <textarea id="messageTexte" rows="3" placeholder="Écrivez votre message..."></textarea>
                    <button id="btnEnvoyerMessage">Envoyer</button>
                </div>
            </div>
        </div>
    </main>
    
        
       <button id="backToAccueil" class="btn-retour"><i class="fas fa-arrow-left"></i> Retour à l'accueil</button>
        <footer>
        <p>© 2026 Taroudant UIZ Way  Covoiturage Étudiants Taroudant (ENSIASD & FPT)</p>
    </footer>
    <script src="../js/messagerie_passager.js"></script>
</body>
</html>