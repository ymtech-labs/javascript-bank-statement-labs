# Analyser un relevé bancaire en JavaScript

Ce petit projet part d'une liste d'opérations bancaires et calcule un bilan dans le terminal. Il sert à revoir les fonctions, les boucles, les tableaux, les objets et les modules.

La branche `main` contient le **projet corrigé**. Chaque étape a sa propre branche, avec **une erreur à trouver**.

## Commencer

```bash
git clone https://github.com/ymtech-labs/javascript-bank-statement-labs.git
cd javascript-bank-statement-labs
git switch step-1-balance
```

Le README change avec la branche : ouvrez-le dans VS Code, il explique l'étape.

| Étape | Branche | Fichier à corriger | Ce qu'on revoit |
| --- | --- | --- | --- |
| 1 | `step-1-balance` | `functions/balance.js` | Fonctions, accumulateur |
| 2 | `step-2-search` | `functions/search.js` | `find` et `filter` |
| 3 | `step-3-expenses` | `functions/expenses.js` | Boucles, nombres négatifs |
| 4 | `step-4-categories` | `functions/categories.js` | Les clés d'un objet |
| 5 | `step-5-sort` | `functions/sort.js` | Trier un tableau |
| 6 | `step-6-labels` | `functions/labels.js` | Doublons, complexité |
| 7 | `step-7-report` | `index.js` | Ordre d'exécution |
| 8 | `step-8-chalk` | `package.json` | Installer un package |

Les étapes précédentes sont déjà corrigées dans chaque branche. Vous pouvez donc commencer par celle que vous voulez.

### Pour chaque étape

1. Placez-vous sur la branche : `git switch step-1-balance`.
2. Lancez `npm run dev` et regardez ce qui s'affiche.
3. Cherchez l'erreur, corrigez-la et enregistrez.
4. Comparez avec la correction, plus bas dans cette page.

### Git refuse de changer de branche ?

Vous avez des modifications qui ne sont pas enregistrées dans Git. Deux solutions :

```bash
git restore . # annule vos modifications
```

```bash
git add .
git commit -m "fix: correct step 1" # garde votre travail sur cette branche
```

## Lancer le projet corrigé

Placez-vous sur la branche `main`. Il faut Node.js 22 ou plus récent (`node -v` pour vérifier). La version corrigée utilise le package `chalk` : installez-le avant de lancer le projet.

```bash
npm install
npm start
```

Pour les étapes 1 à 7, il n'y a rien à installer. Avec `npm run dev`, le programme se relance à chaque enregistrement.

Résultat attendu, avec les dépenses en rouge et les revenus en vert :

```txt
===== Le relevé =====
Salaire : 1800 €
Loyer : -650 €
Carrefour : -82 €
Netflix : -14 €
Carrefour : -45 €
Remboursement Sam : 30 €
Cinéma : -11 €
Boulangerie : -6 €

===== Le bilan =====
Solde du compte : 1022 €
Plus petite dépense : -6 €
Opérations par catégorie : { revenus: 2, logement: 1, courses: 3, loisirs: 2 }
Libellés sans doublon : Salaire, Loyer, Carrefour, Netflix, Remboursement Sam, Cinéma, Boulangerie
```

## Les fichiers

| Fichier | Son rôle |
| --- | --- |
| `package.json` | La carte d'identité du projet : son nom, ses commandes, et `"type": "module"` pour utiliser `import` et `export`. `dependencies` liste les packages installés |
| `package-lock.json` | Les versions exactes des packages installés. On ne le modifie pas à la main |
| `index.js` | Le point de départ. C'est le seul fichier qui affiche |
| `data/transactions.js` | Le relevé : un tableau d'objets, une ligne par opération. Un montant négatif est une dépense |
| `functions/balance.js` | Calcule le solde |
| `functions/search.js` | Cherche une opération, ou filtre par catégorie |
| `functions/expenses.js` | Trouve la plus petite dépense |
| `functions/categories.js` | Compte les opérations de chaque catégorie |
| `functions/sort.js` | Trie les opérations par montant |
| `functions/labels.js` | Liste les libellés sans doublon |

Les branches des étapes ont aussi `utils/colors.js`, des codes qui mettent le terminal en couleur. L'étape 8 les remplace par `chalk`.

Chaque fichier de `functions` **renvoie** un résultat, et `index.js` l'**affiche**. `search.js` et `sort.js` ne servent pas dans le bilan : vous pouvez les essayer avec les exemples plus bas.

## Les erreurs et leurs corrections

Pour chaque erreur, lisez le code et cherchez le problème **avant** d'ouvrir la correction.

### Étape 1

**Le solde**, dans `functions/balance.js`

```js
export const getBalance = (transactions) => {
  let balance = 0;
  for (const transaction of transactions) {
    balance += transaction.amount;
  }
  console.log(balance);
};
```

La console affiche bien `1022`, mais `const result = getBalance(transactions)` donne `undefined`. Pourquoi ?

<details>
<summary>Voir la correction</summary>

`console.log` **montre** une valeur, `return` la **donne** à celui qui appelle la fonction. Sans `return`, une fonction renvoie `undefined`.

```js
return balance; // à la place du console.log
```

</details>

### Étape 2

**Chercher une opération**, dans `functions/search.js`

```js
export const getAmountLabel = (transactions, label) => {
  const transaction = findByLabel(transactions, label);
  return `${transaction.label} : ${transaction.amount} €`;
};
```

Avec `'Loyer'`, tout va bien. Avec `'Amazon'`, le programme s'arrête : `Cannot read properties of undefined (reading 'label')`. Pourquoi ?

<details>
<summary>Voir la correction</summary>

`find` renvoie `undefined` quand il ne trouve rien, et on ne peut pas lire `.label` sur `undefined`. Il faut une **garde** avant d'utiliser le résultat.

```js
if (transaction === undefined) return 'Opération introuvable';
```

À retenir : `filter`, lui, renvoie toujours un tableau. S'il ne trouve rien, ce tableau est vide.

</details>

Pour essayer, dans `index.js` :

```js
import { getAmountLabel } from './functions/search.js';

console.log(getAmountLabel(transactions, 'Loyer')); // Loyer : -650 €
console.log(getAmountLabel(transactions, 'Amazon')); // Opération introuvable
```

### Étape 3

**La plus petite dépense**, dans `functions/expenses.js`

```js
let max = 0;
for (const expense of expenses) {
  if (expense.amount > max) max = expense.amount;
}
return max;
```

Les dépenses sont négatives, donc la plus petite est la plus proche de zéro : `-6`. Le code renvoie pourtant `0`. Pourquoi ?

<details>
<summary>Voir la correction</summary>

Aucun nombre négatif n'est plus grand que `0`, donc le `if` n'est jamais vrai. On part du **premier élément**, jamais de `0`. Si le tableau est vide, il n'y a pas de premier élément : on renvoie `null`.

```js
if (expenses.length === 0) return null;

let max = expenses[0].amount;
```

</details>

### Étape 4

**Compter par catégorie**, dans `functions/categories.js`

```js
const category = transaction.category;
counts.category = (counts.category ?? 0) + 1;
```

On obtient `{ category: 8 }` au lieu d'un compteur par catégorie. Pourquoi ?

<details>
<summary>Voir la correction</summary>

Avec le **point**, la clé s'appelle toujours « category ». Avec les **crochets**, JavaScript utilise la **valeur** de la variable : `'courses'`, `'loisirs'`, etc.

```js
counts[category] = (counts[category] ?? 0) + 1;
```

`?? 0` fait partir le compteur de 0 quand la catégorie n'existe pas encore. Sans lui, `undefined + 1` donne `NaN`.

</details>

### Étape 5

**Trier**, dans `functions/sort.js`

```js
export const sortByAmount = (transactions) =>
  transactions.sort((a, b) => a.amount - b.amount);
```

Le résultat est bien trié. Mais le relevé d'origine, qui commençait par Salaire, commence maintenant par Loyer. Pourquoi ?

<details>
<summary>Voir la correction</summary>

`sort` modifie le tableau **sur place** : il ne fait pas de copie. `toSorted` renvoie une copie triée et laisse l'original intact.

```js
transactions.toSorted((a, b) => a.amount - b.amount);
```

</details>

Pour essayer, dans `index.js` :

```js
import { sortByAmount } from './functions/sort.js';

console.log(sortByAmount(transactions)[0].label); // Loyer
console.log(transactions[0].label); // Salaire
```

### Étape 6

**Les libellés sans doublon**, dans `functions/labels.js`

```js
const labels = [];
for (const transaction of transactions) {
  if (!labels.includes(transaction.label)) labels.push(transaction.label);
}
return labels;
```

Le résultat est juste, mais le code devient très lent avec une longue liste. Pourquoi ?

<details>
<summary>Voir la correction</summary>

À chaque tour, `includes` relit les libellés déjà trouvés : c'est une boucle dans une boucle, en **O(n²)**. Un `Set` garde des valeurs uniques et n'a pas besoin de tout relire : on passe en **O(n)**.

```js
const seen = new Set();
for (const transaction of transactions) {
  seen.add(transaction.label); // ignoré si déjà présent
}
return [...seen]; // on refait un tableau
```

</details>

### Étape 7

**Le bilan**, dans `index.js`

```js
printReport(transactions);

const printReport = (transactions) => {
  // ...
};
```

Le programme s'arrête : `Cannot access 'printReport' before initialization`. La fonction existe pourtant, plus bas. Pourquoi ?

<details>
<summary>Voir la correction</summary>

JavaScript exécute le fichier de haut en bas, et un `const` n'est utilisable qu'**après** sa ligne. Il faut appeler la fonction après l'avoir déclarée, donc tout en bas du fichier.

</details>

### Étape 8

**Un premier package**, dans `package.json`

```js
import chalk from 'chalk';
```

Le programme s'arrête : `Cannot find package 'chalk'`. Pourtant, le code est juste. Pourquoi ?

<details>
<summary>Voir la correction</summary>

`chalk` n'est pas un fichier du projet : c'est un **package**, un outil publié sur npm. Son nom s'écrit sans `./` ni `.js`, et Node le cherche dans le dossier `node_modules`. Il faut donc l'installer.

```bash
npm install chalk
npm run dev
```

Regardez ce qui a changé :

- `package.json` contient maintenant `dependencies`, avec `chalk` et sa version.
- `package-lock.json` garde les versions exactes. On l'ajoute au commit.
- `node_modules` contient le code téléchargé. On ne le modifie pas et on ne l'ajoute pas au commit : il est dans `.gitignore`, et `npm install` le recrée.

`utils/colors.js` ne sert plus : vous pouvez supprimer le dossier `utils`.

La branche `main` contient cette version finale.

</details>

### Les imports

Trois règles évitent la plupart des erreurs :

1. Le nom entre accolades est exactement celui qui est exporté.
2. Le chemin commence par `./`, qui désigne le dossier du fichier où l'on écrit l'import.
3. L'extension `.js` est obligatoire. Sans elle, Node affiche `Cannot find module`.

## À vous de jouer

1. Remettez une erreur dans un fichier, lancez le projet, puis corrigez-la sans regarder la correction.
2. Ajoutez trois opérations dans `data/transactions.js`. Prévoyez le nouveau bilan avant de lancer le programme.
3. Écrivez `getBiggestExpense`, qui renvoie la plus grosse dépense, et affichez-la dans le bilan.
