# Étape 2 : chercher et filtrer

On veut retrouver une opération par son libellé, ou garder les opérations d'une catégorie.

**Niveau :** 🟢 EASY

**Fichier à corriger :** `functions/search.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 2 : chercher et filtrer =====
find, libellé « Amazon » : undefined
filter, catégorie « voyages » : []
Sans préciser de catégorie, opérations trouvées : 3
Recherche de « Loyer » → Loyer : -650 €

TypeError: Cannot read properties of undefined (reading 'label')
```

### Ce qu'on veut obtenir

```txt
===== Étape 2 : chercher et filtrer =====
find, libellé « Amazon » : undefined
filter, catégorie « voyages » : []
Sans préciser de catégorie, opérations trouvées : 3
Recherche de « Loyer » → Loyer : -650 €
Recherche de « Amazon » → Opération introuvable
```

### À vous de chercher

Tout va bien avec « Loyer ». Pourquoi le programme s'arrête-t-il avec « Amazon » ? Regardez aussi les deux premières lignes : que renvoie `find` quand il ne trouve rien ? Et `filter` ?

## Partie 2 : écrire une fonction

Écrivez et exportez `searchByText(transactions, text)`, qui renvoie les opérations dont le libellé contient le texte. Majuscules et minuscules ne changent rien au résultat.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { filterByCategory, findByLabel, getAmountLabel, searchByText } from './functions/search.js';
```

Puis ajoutez à la fin du fichier :

```js
console.log('Recherche de « car » :', searchByText(transactions, 'car').length);
console.log('Recherche de « zzz » :', searchByText(transactions, 'zzz'));
```

Vous devez obtenir :

```txt
Recherche de « car » : 2
Recherche de « zzz » : []
```

### Points d'attention

- Choisissez entre `find` et `filter` : on veut toutes les opérations trouvées
- `'Carrefour'.includes('car')` vaut `false`, à cause de la majuscule. Mettez les deux textes en minuscules avec `toLowerCase`
- Si rien ne correspond, le résultat est un tableau vide

### Bonus

Que renvoie `searchByText(transactions, '')` ? Pourquoi ? Décidez de ce que vous voulez dans ce cas.

## Vérifier et continuer

Comparez avec la [correction de l'étape 2](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-2), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 2"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-3-expenses
```
