[🇺🇸 In English](README.md)

# Le Téléphone qui tenait bon
### Présentation

**TTB / Le Téléphone qui tenait bon** est un projet d’animation open source conçu pour sensibiliser à l’impact et à la longévité des smartphones. Les participants comparent l’âge de leur appareil de façon ludique et interactive !

### En ligne

[ttb.les-enovateurs.com](https://ttb.les-enovateurs.com/), à ouvrir avec `?event=<slug>` de votre événement.

### Fonctionnement

1. **Scan du QR code** : sur le stand, les participants scannent le QR code de l'événement (`?event=<slug>`).
2. **Saisie** : ils indiquent la marque, le modèle et la date de fabrication de leur téléphone. Une [page d'aide](https://ttb.les-enovateurs.com/aide-telephone.html) explique où la trouver.
3. **Classement** : ils découvrent aussitôt leur rang, du plus ancien au plus récent. Le rang 1 détient « le téléphone qui tenait bon ».
4. **Suite** : ceux qui l'acceptent sont recontactés si leur téléphone gagne, et peuvent s'abonner à la lettre des e-novateurs.

### Technique

Pages statiques (Vite + TypeScript, charte des e-novateurs dans `frontend/public/charte.css`), API et base sur Cloudflare Workers + D1 (`worker/`, `migrations/`).

`frontend/enovateurs/` contient les pages de l'association (lien en bio, devis, engagement), sans lien avec le jeu : supprimez ce dossier si vous réutilisez le projet ([détails](frontend/enovateurs/README.md)).

### Contribution

Les contributions sont les bienvenues ! Proposez vos suggestions et améliorations via issues ou pull requests.

### Licence

Ce projet est open source et sous licence [MIT](LICENSE).
