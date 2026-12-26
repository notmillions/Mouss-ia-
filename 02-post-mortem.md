# Retour d’expérience · Mouss’IA

**Décision : clôturer le prototype local et conserver sa version personnalisée.** Le conseil a produit des synthèses consultables. La question ouverte est de savoir quand ces consultations supplémentaires apportent suffisamment de valeur.

## Ce que les essais établissent

Le 28 février, un enregistrement ne contient aucune réponse individuelle ni évaluation. Sa dernière étape contient un message d’erreur. Le 7 mars, quatre échanges enregistrés contiennent chacun quatre réponses, quatre classements et une synthèse. Le contenu des échanges demeure privé.

Ces traces montrent que le parcours a été utilisé. Elles ne suffisent pas à calculer un taux de fiabilité, à prouver la supériorité du conseil ou à estimer son coût moyen. La raison exacte de l’arrêt reste inconnue.

## Analyse des causes · Pourquoi le premier bilan sous-estimait le projet

1. **Pourquoi l’usage semblait-il incertain ?** Le registre s’appuyait sur la fiche du guide de janvier.
2. **Pourquoi le guide était-il insuffisant ?** Il précédait les essais effectués en février et mars.
3. **Pourquoi un inventaire Git rapide aurait-il manqué la refonte ?** Le dépôt parent enregistrait une référence à un second dépôt Git.
4. **Pourquoi cette référence ne suffisait-elle pas ?** Elle désignait la révision amont. Les modifications de l’interface et onze fichiers nouveaux étaient encore dans le dossier de travail.
5. **Quelle preuve conserver désormais ?** Un clone contrôlé, un relevé de tests daté et un bilan agrégé des essais privés permettent de distinguer le code, l’usage et les résultats.

Cette analyse explique l’écart documentaire. Elle ne permet pas d’attribuer l’échec de février à une cause précise. Le mauvais dossier de lancement de npm était une piste discutée à cette période.

## Analyse des modes de défaillance (AMDEC)

| Risque | Effet pour l’utilisateur | Détection et action proposée |
|---|---|---|
| Un modèle ne répond pas | La synthèse peut sembler unanime avec moins de participants. | Afficher le nombre de réponses reçues sur le nombre attendu et tester un délai dépassé. |
| Un classement ne respecte pas le format | Certains avis pèsent moins dans le classement. | Compter les classements exploitables et signaler les lettres manquantes ou répétées. |
| Le modèle de synthèse échoue | Un message d’erreur occupe la place de la conclusion. | Conserver les avis et permettre de relancer la synthèse seule. |
| Une clé ou un historique rejoint le dépôt | Des données privées deviennent publiques. | Exclure les données dès la copie et contrôler la liste des fichiers du commit. |

## Arbitrage et apprentissage

Avec quatre membres disponibles, une consultation complète peut mobiliser quatre réponses, quatre classements et une synthèse, auxquels peut s’ajouter la génération du titre. Le temps de réponse dépend aussi du participant le plus lent à chaque phase parallèle. L’accord des modèles peut masquer une même erreur dans plusieurs réponses.

Pour une reprise, choisir dix questions avec une réponse de référence et un budget plafond avant les essais. Comparer les réponses en aveugle, dans un ordre aléatoire. Noter les erreurs corrigées par les critiques et celles introduites par la synthèse. Décider ensuite pour quels types de questions ce délai et ce coût sont justifiés.

**Leçon réutilisable.** Dès le premier essai, conserver une question synthétique et ses critères de réussite. Ce petit cas permet de tester une nouvelle interface sans exposer l’historique personnel ni engager de frais de modèle.

[Plan global](README.md) · [Journal de bord](03-journal-de-bord.md)
