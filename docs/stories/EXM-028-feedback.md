### EXM-028 — Avis après les parcours clés

**Type :** feature · **Dépendances :** EXM-011 · **Taille :** M

#### Pourquoi
Savoir, pendant le pilote, ce qui marche et ce qui bloque, directement après les moments qui comptent, sans questionnaire ni relance pénible.

#### Décisions produit
- Moments : publication, réservation confirmée, règlement clôturé (candidat) ; réservation déclarée, paiement reçu (assistant) ; décision d'un litige (les deux).
- Format à la manière de Claude.ai : 5 emojis (de « Très déçu » à « Très satisfait »), puis un commentaire facultatif qui apparaît une fois l'emoji choisi.
- Au plus une fois tous les 30 jours par parcours et par personne ; « Plus tard » ferme sans redemander avant ce délai ; jamais bloquant.

#### Décisions d'implémentation
- Le serveur décide quand demander (après la réussite du parcours) et enregistre la demande ; l'application affiche la demande en attente dans une petite carte (`sonner`, en bas à droite), en temps réel par le canal personnel.
- Une demande sans réponse disparaît après 7 jours. Délais dans `src/config/feedback.ts`.
- Admin › Avis : note moyenne et répartition par parcours, derniers commentaires.

#### Critères d'acceptation
- [x] Chaque emoji a un libellé lisible par les lecteurs d'écran ; la note ne dépend pas de la couleur. [A11Y-16]
- [x] La carte se ferme à tout moment et ne revient pas avant 30 jours pour ce parcours. [NOTIF-05]
- [x] Règles pures testées (fréquence, moyenne).
