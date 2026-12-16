| Étape | Pilote  | Copilote  | Difficulté rencontrée |
| :--- | :--- | :--- | :--- |
| **Étape 0** — Préparation du projet (`react-router`, CSS, `signalements.js`, `main.jsx`) | Ryan | François | Erreur de syntaxe sur l'apostrophe dans la description de `SIG-1001` en copiant l'annexe B, corrigée en passant aux guillemets doubles. |
| **Étape 1** — Création des composants (`StatCard`, `BadgeStatut`, `SignalementCard`, `FiltreStatut`) | Ryan | François | Oubli de la fonction fléchée dans `onClick` de `FiltreStatut` au premier essai, ce qui déclenchait le filtre dès l'affichage. |
| **Étape 2** — Layout, pages de base et routes imbriquées (`Layout`, `TableauDeBord`, `Signalements`, `NonTrouvee`) | François | Ryan | Le lien « Tableau de bord » restait actif sur toutes les pages tant que l'attribut `end` n'était pas ajouté sur `<NavLink to="/">`. |
| **Étape 3** — Page de détail paramétrée (`SignalementDetail`, route `signalements/:id`) | François | Ryan | Plantage de la page sur une URL inventée (`/signalements/SIG-9999`) avant d'ajouter la vérification `if (!signalement)` après `find()`. |
| **Étape 4** — Connexion et guard d'accès (`Connexion`, `RouteProtegee`, gestion de l'état `agent` dans `App.jsx`) | Ryan | François | Redirection en boucle tant que la route `/connexion` était placée par erreur à l'intérieur de `<RouteProtegee>`. |
| **Étape 5** — Vérifications finales, `README.md` et captures d'écran | Ryan & François | Ryan & François | Aucune difficulté majeure ; vérification complète des 5 scénarios de test et nettoyage des imports inutilisés dans VS Code. |
