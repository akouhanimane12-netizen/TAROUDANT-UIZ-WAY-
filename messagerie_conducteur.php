<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Messagerie - Conducteur</title>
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
                <li><a href="accueil_conducteur.php">Accueil</a></li>
                <li><a href="a_propos.php?role=conducteur">À propos</a></li>
                <li><a href="mes_trajets.php">Mes trajets</a></li>
                <li><a href="messagerie_conducteur.php" class="active">Messages</a></li>
                <li><a href="#" id="logoutBtn">Déconnexion</a></li>
            </ul>
        </nav>
    </header>
    <main>
        <h1>📩 Messagerie (espace conducteur)</h1>
        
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
                <div id="messagesList" class="messages-list"></div>
                <div class="message-input">
                    <textarea id="messageTexte" rows="3" placeholder="Écrivez votre message..."></textarea>
                    <button id="btnEnvoyerMessage">Envoyer</button>
                </div>
            </div>
        </div>
    </main>
   
        <button id="backToAccueil" class="btn-retour">← Retour accueil conducteur</button>
         <footer>
        <p>© 2026  Taroudant UIZ Way - Covoiturage Étudiants Taroudant (ENSIASD & FPT)</p>
</footer>

    <script src="../js/messagerie_conducteur.js"></script>
</body>
</html>

   