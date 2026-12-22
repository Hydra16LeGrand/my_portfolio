# Charte graphique « Lagune & Terre cuite »

Une identité chaleureuse et lisible, inspirée d'Abidjan : le coton, la terre cuite,
la lagune et le soleil. Elle évite les codes visuels des sites générés par IA
(violet, dégradés, halos lumineux, cartes en verre dépoli).

## Couleurs

| Rôle | Nom | Clair | Sombre | Usage |
| --- | --- | --- | --- | --- |
| Fond | Coton | `#FBF6EE` | `#14201C` | fond de page |
| Fond alterné | Sable | `#F3EADB` | `#1D2C27` | une section sur deux, schémas |
| Surface | Papier | `#FFFDF9` | `#1A2924` | cartes, formulaire |
| Texte | Encre | `#1D2B27` | `#F4EEE4` | titres et texte principal |
| Texte secondaire | Encre douce | `#4B5A55` | `#C5CDC8` | paragraphes, légendes |
| Action | Terre cuite | `#B9481A` | `#F08A55` | chiffres clés, survol des boutons, numéros |
| Repère | Lagune | `#0B6E5B` | `#4CC3A4` | liens, coches, statuts |
| Surlignage | Soleil | `#F2B33D` | `#F4C35A` | mots surlignés, étape humaine, autocollants |

Contrastes vérifiés (WCAG AA) : encre sur coton 13,7:1, encre douce 6,8:1,
terre cuite 4,9:1, lagune 5,8:1. Sur le jaune soleil, le texte reste toujours
en encre foncée.

## Typographie

- **Fraunces** (titres) : un serif doux et expressif, réglé avec l'axe `SOFT`.
- **Figtree** (texte) : une linéale ronde et très lisible.
- **IBM Plex Mono** (étiquettes) : numéros de section, dates, statuts, en petites capitales.

## Motifs

- **Surligneur soleil** sous les mots importants (classe `highlight`).
- **Photo encadrée** d'un trait d'encre, avec un bloc soleil décalé derrière.
- **Autocollants** légèrement inclinés pour les informations courtes.
- **Schémas de parcours** : chaque étape dans une case, l'étape humaine en jaune.
- **Traits pleins** pour séparer les blocs, plutôt que des ombres.

## Règles

- Une seule couleur d'accent par élément ; pas de dégradé.
- Coins arrondis modérés : 6 px pour les étiquettes, 10 à 16 px pour les cartes.
- Animations discrètes : une apparition au premier passage, rien en boucle.
  Elles disparaissent si le système demande de réduire les animations.
- Les jetons de couleur sont dans `src/app/globals.css` (`:root` et `.dark`).
