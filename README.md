# Mouss’IA · LLM Council

**Vision 2026 · Projet 02 · Clos au stade de prototype utilisé en local**

Comment choisir entre plusieurs réponses plausibles à une même question ? Mouss’IA permet de lire les réponses côte à côte, d’examiner les critiques des modèles et de comparer la synthèse finale aux propositions initiales. L’utilisateur garde le dernier mot.

Le 7 mars 2026, quatre échanges enregistrés ont atteint la synthèse avec quatre réponses et quatre évaluations chacun. Ces essais attestent que le parcours a fonctionné. Ils ne mesurent pas la qualité du résultat face à un modèle seul.

[Post-mortem](02-post-mortem.md) · [Journal de bord](03-journal-de-bord.md) · Guide du 15 janvier référencé dans le registre local (ID 02)

## Plan global et PRD

### Besoin et périmètre

Une personne qui compare des avis de modèles doit habituellement recopier sa question, rapprocher les réponses et retrouver l’origine d’une objection. Le prototype conserve les trois étapes dans une seule conversation. Le critère d’usage est simple : pouvoir lire la synthèse, retrouver les réponses qui la précèdent et examiner les critiques avant de se prononcer.

| Action | Réalisation dans le prototype | Limite |
|---|---|---|
| Poser une question | Le formulaire lance une consultation et affiche sa progression. | Les requêtes partent vers OpenRouter. |
| Comparer les avis | Chaque réponse dispose de sa propre carte. | Un fournisseur indisponible peut réduire le nombre de réponses. |
| Examiner les critiques | Les modèles évaluent des réponses désignées par lettres. | Masquer les noms ne garantit pas l’indépendance des jugements. |
| Lire et copier la conclusion | Un modèle de synthèse reçoit les propositions et les évaluations. | La synthèse peut reproduire une erreur commune. |
| Relire une session | L’historique est enregistré sur le disque de l’utilisateur. | Les sessions privées sont exclues de cette archive publique. |

### Architecture et origine du code

Adaptation du [LLM Council d’Andrej Karpathy, révision 92e1fcc](https://github.com/karpathy/llm-council/tree/92e1fccb1bdcf1bab7221aa9ed90f9dc72529131). Le serveur reprend la logique de cette révision. La personnalisation de Mouss’IA porte principalement sur le tableau de bord React, les cartes, les onglets, la barre latérale et le suivi visuel du débat.

1. [React et Vite](frontend/src/App.jsx) envoient la question à [FastAPI](backend/main.py). L’interface reçoit les événements au fil des étapes.
2. [Le conseil](backend/council.py) interroge en parallèle les modèles de [la configuration](backend/config.py). Les réponses reçoivent des lettres avant leur classement par les pairs.
3. Le modèle de synthèse reçoit la question, les réponses et les évaluations. [Le stockage](backend/storage.py) conserve les échanges en JSON dans le dossier local `data/conversations/`.

L’application tourne sur la machine. **Les questions, les réponses à évaluer et les demandes de synthèse sont transmises à des services externes.** Les appels peuvent être facturés. Utiliser des exemples non confidentiels et vérifier les modèles disponibles avant de relancer le projet.

## Relancer depuis un clone

Prérequis : Python 3.10 ou supérieur, uv, Node.js 22.12 ou supérieur et npm. Exécuter les commandes depuis la racine du dépôt. Le dossier parent de l’ancienne installation contenait aussi des fichiers npm. Les dépendances de l’application se trouvent dans `frontend/`.

Dans un premier terminal, créer le fichier privé `.env` à la racine et y définir `OPENROUTER_API_KEY`. Vérifier les identifiants des modèles dans `backend/config.py` avant tout appel réel.

```sh
uv sync --frozen
uv run --frozen uvicorn backend.main:app --host 127.0.0.1 --port 8001
```

Dans un deuxième terminal, également depuis la racine :

```sh
npm --prefix frontend ci
npm --prefix frontend run dev
```

Ouvrir [le tableau de bord](http://localhost:5173) et vérifier [l’état du serveur](http://localhost:8001/). Garder le service sur la machine locale, car l’API de consultation de l’historique ne demande pas d’authentification.

## Sprints et feuille de route en cas de reprise

Ce découpage propose un ordre de travail. La clôture ne prévoit aucun nouveau sprint.

| Sprint | Travail | Critère de sortie |
|---|---|---|
| 1 · Reproductibilité | Corriger les deux erreurs ESLint et documenter les versions de modèles disponibles. | Un clone propre compile et les contrôles de style passent. |
| 2 · Fiabilité | Simuler un fournisseur absent, un classement incomplet et une synthèse en échec. | L’écran indique les avis manquants et distingue une erreur d’une réponse. |
| 3 · Valeur | Comparer à l’aveugle le conseil et un modèle seul sur les mêmes questions. | Pour chaque cas, consigner le choix du lecteur, les erreurs, le coût et la durée. |

**Décision de reprise proposée.** Continuer seulement si les critiques permettent de corriger des erreurs utiles à l’utilisateur et si le surcoût mesuré lui convient. [Voir le protocole et les limites](02-post-mortem.md).
