# Clicksansbug

## Backend

### Prérequis
- Node.js 24 LTS, pnpm 12.14.0 (champ `packageManager` de `package.json`)
- Comptes / accès nécessaires : Resend (clé d'API dédiée au site, domaine `clicksansbug.ch` vérifié), Umami Cloud (identifiant du site, production seulement), Netlify (hébergement)

### Installation et lancement en local
```bash
pnpm install
cp .env.example .env.local   # puis renseigner les valeurs (voir « Variables d'environnement »)
pnpm dev
```

### Variables d'environnement
La liste complète, commentée, est dans `.env.example`. Elles sont validées au démarrage et au build par `src/config/env.ts` : si une variable requise manque, `pnpm run build` échoue en listant toutes les variables en cause.

| Variable | Rôle | Requise |
|---|---|---|
| `RESEND_API_KEY` | envoi des deux emails du formulaire de devis | partout : **clé de test** en local et dans les aperçus Netlify, **clé de production** dans le contexte « production » de Netlify seulement. Les deux envoient de vrais emails : pas de mode simulé. |
| `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | identifiant public du site Umami | non : à remplir seulement dans le contexte « production » de Netlify ; vide, aucun script Umami n'est chargé |

En ligne, les valeurs se saisissent dans Netlify (Site configuration › Environment variables), par contexte de déploiement.

### Base de données
Aucune base de données : le formulaire n'enregistre rien, il envoie deux emails.

### Tests
- Tests automatisés (Vitest : règles du ticket des tarifs, schéma du formulaire, anti-spam, contenu des emails, traitement de la demande) : `pnpm test` (ou `pnpm exec vitest run` pour une seule passe)
- Test manuel de l'action serveur : `pnpm test:actions`. Il lit `.env.local` et a besoin de `RESEND_API_KEY` (la clé de test). Le cas valide envoie **deux vrais emails**, tous deux à info@clicksansbug.ch : la notification (objet « Demande de devis : Test automatique ») et l'accusé de réception (objet « Votre demande est bien arrivée »).

### Déploiement
Netlify, offre Free, adaptateur Next.js de Netlify. Étapes :
1. Définir `RESEND_API_KEY` dans tous les contextes : clé de test pour les aperçus, clé de production pour le contexte « production ». Définir `NEXT_PUBLIC_UMAMI_WEBSITE_ID` dans le contexte « production » uniquement.
2. Aucune migration, aucun webhook, aucune tâche planifiée.

Le formulaire de devis est une Server Action (`sendQuoteRequest`), exécutée par les fonctions Netlify (région US East, Ohio).

### Services externes
| Service | Usage | Variables d'environnement | Compte détenu par |
|---|---|---|---|
| Resend (région UE, Irlande) | notification de demande de devis à info@clicksansbug.ch et accusé de réception au visiteur, expéditeur `Clicksansbug <site@clicksansbug.ch>` | `RESEND_API_KEY` | Clicksansbug |
| Umami Cloud (région UE) | statistiques sans cookie, événements `devis-envoye` et `clic-devis` | `NEXT_PUBLIC_UMAMI_WEBSITE_ID` | Clicksansbug |
| Netlify | hébergement et exécution de la Server Action | aucune dans le code | Clicksansbug |

L'adresse du script Umami est la constante `UMAMI_SCRIPT_URL` de `src/config/analytics.ts` : si le tableau de bord Umami en donne une autre, c'est là qu'on la remplace.

### Données personnelles (nLPD / RGPD)
Aucune donnée n'est stockée par le site : les champs du formulaire sont validés par le serveur puis transmis par email (Resend), et rien n'est gardé ensuite. Les journaux du serveur ne contiennent aucune donnée personnelle (ni nom, ni email, ni téléphone, ni contenu) : seulement le type d'événement (« refus : piège », « refus : envoi trop rapide », échec d'envoi avec le code d'erreur du service). Il n'y a donc aucune fonction de suppression : une demande de suppression porte sur les emails reçus dans la boîte info@clicksansbug.ch et chez Resend (journal d'envoi), à traiter à la main.
# site
# site
# site
# site
