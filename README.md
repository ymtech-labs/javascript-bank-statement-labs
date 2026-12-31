# Étape 4 : compter par catégorie

On veut savoir combien il y a d'opérations dans chaque catégorie.

**Niveau :** 🟡 MEDIUM

**Fichier à corriger :** `functions/categories.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 4 : compter par catégorie =====
Opérations par catégorie : { category: 8 }
```

### Ce qu'on veut obtenir

```txt
===== Étape 4 : compter par catégorie =====
Opérations par catégorie : { revenus: 2, logement: 1, courses: 3, loisirs: 2 }
```

### À vous de chercher

Pourquoi n'y a-t-il qu'une seule clé dans l'objet, et pourquoi s'appelle-t-elle `category` ?

## Partie 2 : écrire une fonction

Écrivez et exportez `sumByCategory(transactions)`, qui renvoie le total des montants de chaque catégorie.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { countByCategory, sumByCategory } from './functions/categories.js';
```

Puis ajoutez à la fin du fichier :

```js
console.log('Total par catégorie :', sumByCategory(transactions));
```

Vous devez obtenir :

```txt
Total par catégorie : { revenus: 1830, logement: -650, courses: -133, loisirs: -25 }
```

### Points d'attention

- Partez de `countByCategory` : au lieu d'ajouter 1, que faut-il ajouter ?
- La première fois qu'une catégorie apparaît, elle n'a pas encore de total
- Vérifiez le total des courses de tête : -82, -45 et -6

### Bonus

Écrivez `getMainCategory(transactions)`, qui renvoie le nom de la catégorie où l'on dépense le plus. `Object.entries` peut vous aider.

## Vérifier et continuer

Comparez avec la [correction de l'étape 4](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-4), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 4"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-5-sort
```
