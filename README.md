# Étape 1 : le solde

On veut additionner tous les montants pour connaître le solde du compte.

**Niveau :** 🟢 EASY

**Fichier à corriger :** `functions/balance.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 1 : le solde =====
Dans la fonction, balance vaut : 1022
Après l'appel, result vaut : undefined
```

### Ce qu'on veut obtenir

```txt
===== Étape 1 : le solde =====
Après l'appel, result vaut : 1022
```

### À vous de chercher

Le bon total apparaît à la première ligne. Pourquoi `result` vaut-il `undefined` à la deuxième ?

## Partie 2 : écrire une fonction

Écrivez et exportez `getTotalExpenses(transactions)`, qui renvoie le total des dépenses. Les revenus ne comptent pas.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { getBalance, getTotalExpenses } from './functions/balance.js';
```

Puis ajoutez à la fin du fichier :

```js
console.log(`Total des dépenses : ${VALUE}${getTotalExpenses(transactions)} €${RESET}`);
```

Vous devez obtenir :

```txt
Total des dépenses : -808 €
```

### Points d'attention

- Une dépense a un montant négatif
- `continue` passe à l'opération suivante, mais un simple `if` suffit
- Renvoyez le total : c'est `index.js` qui l'affiche

### Bonus

Écrivez `getAverage(transactions)`, le montant moyen d'une opération. Que doit-elle renvoyer pour un relevé vide ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 1](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-1), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 1"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-2-search
```
