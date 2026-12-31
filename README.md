# Étape 3 : la plus petite dépense

Les dépenses sont des nombres négatifs. La plus petite est donc la plus proche de zéro.

**Niveau :** 🟢 EASY

**Fichier à corriger :** `functions/expenses.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 3 : la plus petite dépense =====
Plus petite dépense trouvée : 0 €
Avec un relevé vide : 0
```

### Ce qu'on veut obtenir

```txt
===== Étape 3 : la plus petite dépense =====
Plus petite dépense trouvée : -6 €
Avec un relevé vide : null
```

### À vous de chercher

Cherchez vous-même la plus petite dépense dans `data/transactions.js`. Pourquoi le programme affiche-t-il `0`, qui n'est même pas dans le relevé ? Et que faut-il renvoyer quand le relevé est vide ?

## Partie 2 : écrire une fonction

Écrivez et exportez `getBiggestExpense(transactions)`, qui renvoie le montant de la plus grosse dépense, ou `null` s'il n'y en a aucune.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { getBiggestExpense, getSmallestExpense } from './functions/expenses.js';
```

Puis ajoutez à la fin du fichier :

```js
console.log(`Plus grosse dépense trouvée : ${VALUE}${getBiggestExpense(transactions)} €${RESET}`);
console.log(`Plus grosse dépense, relevé vide : ${VALUE}${getBiggestExpense([])}${RESET}`);
```

Vous devez obtenir :

```txt
Plus grosse dépense trouvée : -650 €
Plus grosse dépense, relevé vide : null
```

### Points d'attention

- La plus grosse dépense est le nombre le plus éloigné de zéro, donc le plus petit
- Réutilisez `getExpenses`, qui est déjà dans le fichier
- Pensez au relevé vide **avant** de lire le premier élément

### Bonus

Renvoyez l'opération entière au lieu du montant, pour pouvoir afficher aussi son libellé.

## Vérifier et continuer

Comparez avec la [correction de l'étape 3](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-3), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 3"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-4-categories
```
