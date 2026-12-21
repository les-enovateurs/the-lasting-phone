# Pages propres aux e-novateurs

Ces fichiers **ne font pas partie du jeu** « Le téléphone qui tenait bon ». Ce sont les pages de l'association, hébergées ici par commodité sur ttb.les-enovateurs.com :

- `social.html` : lien en bio de nos réseaux sociaux. Deux modes : public par défaut, salon avec `?salon` ou les jours listés dans `SALONS` (offres pros, « J'en parle à… », chiffres).
- `devis.html` : demande de devis (envoyée à l'API fif.les-enovateurs.com).
- `engage.html` : rejoindre l'équipe, faire un don.
- `flyer-pro.pdf`, `atelier-les-enovateurs.pdf` : plaquettes.

Au build, Vite les copie à la racine de `dist/` (voir `vite.config.js`), leurs adresses publiques ne changent donc pas.

**Vous réutilisez le jeu pour votre événement ?** Supprimez ce dossier et la ligne `enovateurs/*` de `vite.config.js`. Le jeu n'en dépend pas, à part le lien « Suivre Les e-novateurs » de `index.html` vers `/social.html`, à remplacer par vos propres réseaux.
