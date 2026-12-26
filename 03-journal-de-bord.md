# Journal de bord · Projet 02 — LLM Council

**Clôture confirmée comme prototype utilisé en local.** La question posée dans le registre était de savoir si le guide avait donné lieu à un usage réel. Les traces du 7 mars apportent une réponse positive.

## Chronologie des décisions

| Date | Décision ou constat | Preuve et portée |
|---|---|---|
| 15 janvier 2026 | Un guide francophone est référencé. | Registre Vision 2026, onglet des fichiers, entrée du guide LLM Council. Seules les métadonnées ont été vérifiées. |
| 17 février | Le porteur veut reproduire la démarche du guide sur son ordinateur. | Le fil « Branche · Créer LLM Council Local » évoque le projet d’Andrej Karpathy et une installation Windows avec VS Code. Le PDF joint reste inaccessible dans ce fil. |
| 28 février | Le serveur Python démarre. Le lancement npm depuis le dossier parent pose problème. | Échanges de dépannage et premier commit local du dépôt parent, `7502ffd`. Une session locale se termine en erreur. Le lien causal entre ces faits reste incertain. |
| 5 mars | Le porteur confirme le fonctionnement et cherche une interface plus lisible. | Discussion des variantes de présentation, puis demande d’un prompt pour réaliser la refonte. |
| 7 mars | Le tableau de bord prend forme. | Le fil mentionne une capture de l’interface. Les composants locaux confirment les cartes, les onglets et la progression. Quatre échanges locaux aboutissent à une synthèse. |
| 17 mars | Le porteur demande un rapport LaTeX. | La demande est documentée. La livraison du rapport reste à confirmer. |
| Décembre 2026 | Le registre classe le sujet en exploration. Le porteur confirme ensuite la clôture du prototype utilisé localement. | Le classement final tient compte du dépôt, des échanges et des résultats enregistrés. |

## Décisions d’archivage

Le dépôt parent suivait le dossier de l’application sous forme de pointeur Git. Son commit `89f692f` du 7 mars portait surtout sur les dépendances npm du parent. L’archive publique reprend directement le dossier applicatif, avec les modifications locales et les onze fichiers supplémentaires de l’interface. Elle évite ainsi de dépendre d’un second clone. Le code de référence est [la révision 92e1fcc](https://github.com/karpathy/llm-council/commit/92e1fccb1bdcf1bab7221aa9ed90f9dc72529131).

Le fichier de configuration privé, les conversations, les environnements, les dépendances installées et les fichiers de compilation sont exclus de la publication. Les identifiants des échanges de travail restent dans le journal local.

## Contrôles de clôture

| Contrôle | Résultat et interprétation |
|---|---|
| Compilation React | Réussie avec Node.js 22 et Vite 7. Le tableau de bord se compile depuis les sources récupérées. |
| API FastAPI | Vérification locale de l’état du service, création, envoi standard et en flux, puis relecture depuis un répertoire temporaire. Les quatre avis, les quatre évaluations et la synthèse ont été retrouvés dans les deux parcours avec des réponses simulées. |
| Analyse statique | Deux erreurs ESLint dans `frontend/src/App.jsx` aux lignes 22 et 28. Les effets référencent les fonctions de chargement avant leur déclaration. La version retrouvée est conservée. |
| Services externes | Aucun nouvel appel réel aux modèles. La disponibilité actuelle des modèles et le coût n’ont pas été vérifiés. |

## Modules cognitifs appliqués aux trois documents

La grille Vision sert à relire le projet. Elle ne décrit pas des agents logiciels exécutés dans le prototype.

- **Plan global** — M01 et M04 identifient le besoin du lecteur. M03 et M08 retracent le trajet d’une question dans le code. M05 et M14 définissent les conditions de reprise et le budget à mesurer.
- **Post-mortem** — M02 conteste la conclusion initiale du registre. M06 et M07 dégagent un usage à tester et une leçon transférable. M13 propose une comparaison à l’aveugle. M16 relie les pannes des modèles, le temps d’attente et la confiance dans la synthèse.
- **Journal** — M09 recoupe les sources. M10 et M12 vérifient les parcours et consignent les écarts. M11 distingue les éléments privés des preuves publiques. M15 enregistre la clôture.

## Repères pour la suite

[Plan et installation](README.md) · [Retour d’expérience](02-post-mortem.md) · [Définition des modèles](backend/config.py) · [Interface des trois étapes](frontend/src/components/dashboard/DebateBlock.jsx)

La note à retenir est de conserver, dès le premier essai, le nombre de réponses effectivement reçues et les erreurs rencontrées. Une capture du seul résultat final ne permet pas de vérifier la participation de chaque modèle.
