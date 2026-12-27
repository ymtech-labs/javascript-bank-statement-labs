# Étape 2 : chercher et filtrer

On veut retrouver une opération par son libellé, ou garder les opérations d'une catégorie.

**Fichier à corriger :** `functions/search.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt
===== Étape 2 : chercher et filtrer =====
find, libellé « Amazon » : undefined
filter, catégorie « voyages » : []
Sans préciser de catégorie, opérations trouvées : 3
Recherche de « Loyer » → Loyer : -650 €

TypeError: Cannot read properties of undefined (reading 'label')
```

## Ce qu'on veut obtenir

```txt
===== Étape 2 : chercher et filtrer =====
find, libellé « Amazon » : undefined
filter, catégorie « voyages » : []
Sans préciser de catégorie, opérations trouvées : 3
Recherche de « Loyer » → Loyer : -650 €
Recherche de « Amazon » → Opération introuvable
```

## À vous de chercher

Tout va bien avec « Loyer ». Pourquoi le programme s'arrête-t-il avec « Amazon » ? Regardez aussi les deux premières lignes : que renvoie `find` quand il ne trouve rien ? Et `filter` ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 2](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-2).

Passez ensuite à l'étape suivante : `git switch step-3-expenses`. Si Git refuse à cause de vos modifications, tapez `git restore .` pour les annuler, ou faites un commit pour les garder.
