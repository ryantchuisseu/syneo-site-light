# SYNEO — site vitrine (version simple)

Version vitrine classique du site SYNEO, demandée après la revue de la V1 :
« rendre le site light, à l'image de celui de l'IAC ».
La V1 (`ryantchuisseu/syneo-site-web`) n'est pas modifiée.

## Ce qui change par rapport à la V1

| | V1 (syneo-site-web) | Version simple |
|---|---|---|
| Style | Éditorial, portail média, scènes immersives | **Vitrine classique** : bandeau d'accueil, sections, cartes |
| Animations | 9 (prisme 3D, film plein écran, roue, texte qui s'allume…) | **Aucune** |
| Polices | 4 | **1** (Figtree) |
| Pages | 1 fichier, pages par ancres (`#programme`) | **7 vraies pages HTML** |
| Film (3,2 Mo) | Lecture automatique | **Chargé au clic** |
| Contenu | — | **Repris de la V1** (textes, chiffres, équipe, partenaires, paliers) |

Conservé : compte à rebours vers le 18 novembre (il affiche « Terminé » ensuite), onglets des 6 conférences, filtre des actualités par rubrique,
formulaires qui préparent un message WhatsApp, boutons « Copier », bouton WhatsApp fixe.

## Fichiers

```
index.html          Accueil
actualites.html     Actualités (filtre par rubrique) + galerie photo
article.html        Page d'un article (photo, vidéo YouTube, texte)
prisme.html         Le programme PRISME (7 étapes + conférences en onglets)
a-propos.html       Qui sommes-nous
partenaires.html    Partenaires + offres de sponsoring
contribuer.html     Proposer un contenu (formulaire vers WhatsApp)
contact.html        Contact (formulaire vers WhatsApp, coordonnées)
data/               Le contenu modifiable : articles, galerie, partenaires, équipe, sponsoring, accueil
assets/img/         Les photos envoyées depuis l'espace d'administration
assets/             Styles (style.css), scripts (main.js), logo, film
.pages.yml          Configuration de l'espace d'administration (Pages CMS)
GUIDE-GESTION.md    Mode d'emploi pour les personnes qui publient
```

## Modifier le contenu sans toucher au code

Les articles, la galerie, les partenaires, l'équipe et les offres de sponsoring sont des fichiers
du dossier `data/`. L'espace d'administration **Pages CMS** (https://app.pagescms.org) les modifie
avec des formulaires, y compris l'envoi de photos et l'ajout de vidéos YouTube.
Mode d'emploi : [GUIDE-GESTION.md](GUIDE-GESTION.md).

## Tester en local

Le contenu est chargé depuis `data/`, il faut donc un petit serveur (un double-clic sur
`index.html` n'affiche pas les articles) :

```bash
python3 -m http.server 8000   # puis http://localhost:8000
```

## Voir / mettre en ligne

- Voir « Tester en local » ci-dessus (connexion Internet nécessaire pour la police).
- Vercel, Netlify, GitHub Pages ou hébergeur classique : déposer le dossier tel quel, aucune compilation.
