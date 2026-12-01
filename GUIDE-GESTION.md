# Guide : modifier le site SYNEO

Ce guide s'adresse à la personne qui publie les actualités, les photos et les vidéos.
**Aucune connaissance technique n'est nécessaire** : tout se fait dans des formulaires.

L'outil s'appelle **Pages CMS**. Il se connecte au dépôt GitHub du site. Quand on clique sur
**Enregistrer**, le site se met à jour tout seul en 1 à 2 minutes.

---

## 1. Première installation (une seule fois, par l'administrateur du dépôt)

1. Aller sur **https://app.pagescms.org** et cliquer sur **Se connecter avec GitHub**.
2. Installer l'application GitHub **Pages CMS** sur le compte qui possède le dépôt
   (choisir uniquement le dépôt `syneo-site-light`).
3. Ouvrir le projet **syneo-site-light**. Les rubriques apparaissent dans le menu de gauche.
4. Pour ajouter un éditeur : menu **Collaborators**, puis **Invite collaborator**, saisir son
   adresse e-mail. La personne reçoit un lien et se connecte avec **cette même adresse e-mail**.
   Elle n'a pas besoin de compte GitHub.

> À tester avec la première personne invitée : modifier un texte et vérifier que le site change.

---

## 2. Publier tous les jours

Ouvrir **https://app.pagescms.org**, choisir le projet **syneo-site-light**, puis la rubrique voulue.

| Je veux… | Rubrique | Ce que je fais |
|---|---|---|
| Publier un article | **Articles (Actualités)** | **Ajouter une entrée**, remplir les champs, **Enregistrer** |
| Ajouter une photo à un article | **Articles** | Dans l'article, champ **Photo de l'article**, puis **Choisir ou envoyer une image** |
| Ajouter une vidéo | **Articles** | Dans le champ **Lien de la vidéo (YouTube)**, coller l'adresse de la vidéo |
| Ajouter des photos d'événements | **Galerie photo** | Une entrée par photo : légende, photo, catégorie |
| Changer la photo du haut de l'accueil | **Accueil (photo et vidéo)** | Champ **Photo du bandeau d'accueil** |
| Remplacer le film de l'accueil par YouTube | **Accueil (photo et vidéo)** | Champ **Lien YouTube de la vidéo de présentation** |
| Modifier l'équipe | **Équipe** | Nom, fonction, photo (facultative) |
| Modifier les partenaires | **Partenaires** | Nom, catégorie, logo, site web |
| Modifier les offres de sponsoring | **Offres de sponsoring** | Montants et avantages |

### Les champs d'un article

- **Titre** et **Rubrique** : obligatoires.
- **Date de publication** : les articles les plus récents s'affichent en premier.
- **Résumé** : 1 ou 2 phrases, visibles sur la carte.
- **Texte de l'article** : laisser une ligne vide entre deux paragraphes.
  Sans texte, sans photo et sans vidéo, la carte n'ouvre pas de page.
- **Lien personnalisé** : à laisser vide, sauf si la carte doit ouvrir une autre adresse.

---

## 3. Les photos : règles simples

- Format **JPG**, de préférence **moins de 500 Ko** (au-delà, le site devient lent sur téléphone).
- Photos en **paysage** (plus larges que hautes) pour les articles et le bandeau.
- Pour alléger une photo avant l'envoi : **https://squoosh.app** ou **https://tinypng.com**.
- Ne publier que des photos dont SYNEO détient les droits, et dont les personnes visibles
  sont d'accord.

## 4. Les vidéos

- **Ne pas envoyer de vidéo lourde dans le site.** La publier sur **YouTube**, puis coller
  son adresse dans le champ prévu. Elle s'affiche dans l'article.
- Les adresses de type `youtube.com/watch?v=…`, `youtu.be/…` et `youtube.com/shorts/…` fonctionnent.
- Pour une vidéo Facebook ou autre : coller l'adresse, un bouton **Voir la vidéo** s'affiche.

---

## 5. Si quelque chose ne va pas

| Problème | Solution |
|---|---|
| Ma modification n'apparaît pas | Attendre 2 minutes, puis recharger la page avec **Ctrl + F5** |
| Une photo ne s'affiche pas | Elle est peut-être trop lourde ou abîmée : la renvoyer en JPG allégé |
| Je me suis trompé | Rouvrir l'entrée et corriger. L'historique est conservé sur GitHub, rien n'est perdu |
| Je ne vois pas le projet | Vérifier que je suis connecté avec l'adresse e-mail qui a reçu l'invitation |

## 6. Ce qu'on ne modifie pas ici

Ces textes sont dans le code et se changent avec l'aide du développeur :
la page **PRISME** (étapes et conférences), les pages **Contribuer** et **Contact**,
la barre du haut (date de la conférence), la carte « Prochain événement » de l'accueil.
