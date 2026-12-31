# Étape 5 : trier le relevé

On veut les plus grosses dépenses en premier, sans changer l'ordre du relevé d'origine.

**Niveau :** 🟡 MEDIUM

**Fichier à corriger :** `functions/sort.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 5 : trier le relevé =====
Première ligne du relevé trié : Loyer
Première ligne du relevé d'origine : Loyer
```

### Ce qu'on veut obtenir

```txt
===== Étape 5 : trier le relevé =====
Première ligne du relevé trié : Loyer
Première ligne du relevé d'origine : Salaire
```

### À vous de chercher

Le relevé d'origine commence par Salaire dans `data/transactions.js`. Pourquoi commence-t-il maintenant par Loyer ?

## Partie 2 : écrire une fonction

Écrivez et exportez `getTopExpenses(transactions, count)`, qui renvoie les plus grosses dépenses, de la plus grosse à la plus petite. `count` indique combien on en veut.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { getTopExpenses, sortByAmount } from './functions/sort.js';
```

Puis ajoutez à la fin du fichier :

```js
for (const expense of getTopExpenses(transactions, 3)) {
  console.log(`${expense.label} : ${VALUE}${expense.amount} €${RESET}`);
}
console.log(`Si on en demande 100, on en obtient : ${VALUE}${getTopExpenses(transactions, 100).length}${RESET}`);
```

Vous devez obtenir :

```txt
Loyer : -650 €
Carrefour : -82 €
Carrefour : -45 €
Si on en demande 100, on en obtient : 6
```

### Points d'attention

- Réutilisez `sortByAmount` : le tri est déjà fait
- `slice(0, 3)` garde les trois premiers éléments, sans modifier le tableau
- Un revenu ne doit jamais apparaître, même si `count` vaut 100

### Bonus

Écrivez `sortByLabel(transactions)`, qui trie par ordre alphabétique avec `localeCompare`.

## Vérifier et continuer

Comparez avec la [correction de l'étape 5](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-5), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 5"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-6-labels
```
