### EXM-027 — Visite guidée par rôle

**Type :** feature · **Dépendances :** EXM-021, EXM-025 · **Taille :** S

#### Pourquoi
Le premier passage décide de l'adoption. Une courte visite montre où publier, suivre et payer (candidat), ou prendre et être payé (assistant), sans texte long sur les écrans.

#### Décisions produit
- Une visite par rôle, 3 à 5 étapes, à la première arrivée sur la page du rôle (Sessions, File).
- Passable à tout moment ; fermer compte comme « vue ». Mémorisée sur le compte (tous les appareils).
- Relançable depuis le menu du compte, « Visite guidée ».

#### Décisions d'implémentation
- driver.js (MIT) : shadcn n'a pas de composant de visite guidée. Apparence alignée sur les jetons du thème (`globals.css`).
- Les étapes visent des éléments `data-tour` ; un élément caché (menu latéral sur téléphone) est remplacé par le bouton du menu, ou l'étape est sautée. Règle pure testée.

#### Critères d'acceptation
- [x] La visite s'affiche une seule fois par rôle et par compte, et se relance depuis le menu du compte.
- [x] Elle peut être fermée à chaque étape, au clavier compris (Échap). [A11Y-02]
- [x] À 360 px, elle n'utilise que des éléments visibles. [RESP-04]
- [x] Textes en fr et en, sans valeur métier en dur.
