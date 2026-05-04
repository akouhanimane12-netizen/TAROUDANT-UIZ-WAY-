// Gestion des onglets sur la page mentions légales


function showTab(tabId, btnElement) {
    // cache tous les onglets avant d'afficher celui qui a été sélectionné.
    var tabs = document.querySelectorAll('.tab-content');
    for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('active');
    }
    
    // Désactiver tous les boutons
    var btns = document.querySelectorAll('.tab-btn');
    for (var i = 0; i < btns.length; i++) {
        btns[i].classList.remove('active');
    }
    
    // Afficher le contenu sélectionné soit la page condition ou politique
    var selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    
    if (btnElement) {
        btnElement.classList.add('active');
    }
}

// Initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', function() {
    // Récupérer l'ancre dans l'URL
    var hash = window.location.hash.substring(1);
    
    // Récupérer les boutons
    var btns = document.querySelectorAll('.tab-btn');
    
    // Déterminer quel onglet afficher selon l'ancre
    if (hash === 'conditions') {
        showTab('conditions', btns[1]);
    } else if (hash === 'politique') {
        showTab('politique', btns[0]);
    } else {
        showTab('politique', btns[0]);
    }
    
    // Ajouter les événements aux boutons
    for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function(e) {
            var tabId = '';
            var texte = this.textContent;
            
            if (texte.indexOf('Politique') !== -1 || texte.indexOf('confidentialité') !== -1) {
                tabId = 'politique';
            } else if (texte.indexOf('Conditions') !== -1) {
                tabId = 'conditions';
            }
            
            showTab(tabId, this);
        });
    }
});