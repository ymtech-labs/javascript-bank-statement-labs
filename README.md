# Analyser un relevé bancaire en JavaScript

Ce petit projet part d'une liste d'opérations bancaires et calcule un bilan dans le terminal. Il sert à revoir les fonctions, les boucles, les tableaux, les objets et les modules.

La branche `main` contient le **projet corrigé**. Chaque étape a sa propre branche, avec **une erreur à trouver** et **une fonction à écrire**.

## Commencer

Il faut un compte GitHub, Git et Node.js 22 ou plus récent (`node -v` pour vérifier).

1. Cliquez sur **Fork**, en haut de cette page, et **décochez « Copy the main branch only »**. Sinon, vous n'aurez pas les étapes.
2. Clonez votre copie, en remplaçant `votre-pseudo` :

```bash
git clone https://github.com/votre-pseudo/javascript-bank-statement-labs.git
cd javascript-bank-statement-labs
git switch step-1-balance
```

3. Ouvrez le `README.md` dans VS Code : il change avec la branche et contient l'énoncé de l'étape.

| Étape | Branche | Niveau | Fichier à corriger | Ce qu'on revoit | Fonction à écrire |
| --- | --- | --- | --- | --- | --- |
| 1 | `step-1-balance` | 🟢 EASY | `functions/balance.js` | Fonctions, accumulateur | `getTotalExpenses` |
| 2 | `step-2-search` | 🟢 EASY | `functions/search.js` | `find` et `filter` | `searchByText` |
| 3 | `step-3-expenses` | 🟢 EASY | `functions/expenses.js` | Boucles, nombres négatifs | `getBiggestExpense` |
| 4 | `step-4-categories` | 🟡 MEDIUM | `functions/categories.js` | Les clés d'un objet | `sumByCategory` |
| 5 | `step-5-sort` | 🟡 MEDIUM | `functions/sort.js` | Trier un tableau | `getTopExpenses` |
| 6 | `step-6-labels` | 🔴 HARD | `functions/labels.js` | Doublons, complexité | `getRepeatedLabels` |
| 7 | `step-7-report` | 🟡 MEDIUM | `index.js` | Ordre d'exécution | `printTransactions` |
| 8 | `step-8-chalk` | 🟢 EASY | `package.json` | Installer un package | `formatStatus` |

Les étapes précédentes sont déjà corrigées dans chaque branche. Vous pouvez donc commencer par celle que vous voulez.

### Pour chaque étape

1. Placez-vous sur la branche : `git switch step-1-balance`.
2. Lancez `npm run dev` et regardez ce qui s'affiche.
3. **Partie 1 :** cherchez l'erreur, corrigez-la et enregistrez.
4. **Partie 2 :** écrivez la fonction demandée dans le README de la branche.
5. Comparez avec la correction, plus bas dans cette page.
6. Envoyez votre travail, puis changez de branche :

```bash
git add .
git commit -m "feat: complete step 1"
git push
git switch step-2-search
```

Il n'y a pas de pull request à faire.

### Si Git bloque

- **`Your local changes would be overwritten`** : faites un commit pour garder votre travail, ou tapez `git restore .` pour l'annuler.
- **`invalid reference`** : la branche n'est pas dans votre copie. Vous avez sans doute laissé « Copy the main branch only » coché. Récupérez les étapes avec ces commandes, puis utilisez `git push -u origin HEAD` au premier envoi de chaque branche :

```bash
git remote add trainer https://github.com/ymtech-labs/javascript-bank-statement-labs.git
git fetch trainer
git switch step-1-balance
```

- **`git push` est refusé** : vérifiez avec `git remote -v` que l'adresse contient votre pseudo.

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
État du compte : créditeur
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
| `functions/balance.js` | Calcule le solde et le total des dépenses |
| `functions/search.js` | Cherche une opération par libellé ou par texte, ou filtre par catégorie |
| `functions/expenses.js` | Trouve la plus petite et la plus grosse dépense |
| `functions/categories.js` | Compte et additionne les opérations de chaque catégorie |
| `functions/sort.js` | Trie les opérations par montant et donne les plus grosses dépenses |
| `functions/labels.js` | Liste les libellés sans doublon, et ceux qui se répètent |

Les branches des étapes ont aussi `utils/colors.js`, des codes qui mettent le terminal en couleur. L'étape 8 les remplace par `chalk`.

Chaque fichier de `functions` **renvoie** un résultat, et `index.js` l'**affiche**. Certaines fonctions ne servent pas dans le bilan : vous pouvez les essayer avec les exemples plus bas.

## Les corrections

Cherchez **avant** d'ouvrir une correction. Pour la fonction à écrire, plusieurs solutions sont possibles : si la vôtre donne le même résultat, elle est bonne.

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
<summary>Voir la correction de l'erreur</summary>

`console.log` **montre** une valeur, `return` la **donne** à celui qui appelle la fonction. Sans `return`, une fonction renvoie `undefined`.

```js
return balance; // à la place du console.log
```

</details>

**La fonction à écrire** : `getTotalExpenses`, dans `functions/balance.js`

<details>
<summary>Voir une solution</summary>

On garde le même accumulateur, mais on n'ajoute que les montants négatifs.

```js
/**
 * Calcule le total des dépenses.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {number} Le total, négatif, ou 0 s'il n'y a aucune dépense
 */
export const getTotalExpenses = (transactions) => {
  let total = 0;
  for (const transaction of transactions) {
    if (transaction.amount < 0) total += transaction.amount;
  }
  return total;
};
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
<summary>Voir la correction de l'erreur</summary>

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

**La fonction à écrire** : `searchByText`, dans `functions/search.js`

<details>
<summary>Voir une solution</summary>

`filter` garde toutes les opérations trouvées. On met les deux textes en minuscules avant de les comparer.

```js
/**
 * Cherche les opérations dont le libellé contient un texte.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} text - Le texte recherché, en majuscules ou en minuscules
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const searchByText = (transactions, text) => {
  const search = text.toLowerCase();
  return transactions.filter((transaction) => transaction.label.toLowerCase().includes(search));
};
```

</details>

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
<summary>Voir la correction de l'erreur</summary>

Aucun nombre négatif n'est plus grand que `0`, donc le `if` n'est jamais vrai. On part du **premier élément**, jamais de `0`. Si le tableau est vide, il n'y a pas de premier élément : on renvoie `null`.

```js
if (expenses.length === 0) return null;

let max = expenses[0].amount;
```

</details>

**La fonction à écrire** : `getBiggestExpense`, dans `functions/expenses.js`

<details>
<summary>Voir une solution</summary>

C'est la même méthode que `getSmallestExpense`, avec la comparaison dans l'autre sens.

```js
/**
 * Cherche la plus grosse dépense, donc la plus éloignée de zéro.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {number | null} Le montant trouvé, ou null s'il n'y a aucune dépense
 */
export const getBiggestExpense = (transactions) => {
  const expenses = getExpenses(transactions);
  if (expenses.length === 0) return null;

  let min = expenses[0].amount;
  for (const expense of expenses) {
    if (expense.amount < min) min = expense.amount;
  }
  return min;
};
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
<summary>Voir la correction de l'erreur</summary>

Avec le **point**, la clé s'appelle toujours « category ». Avec les **crochets**, JavaScript utilise la **valeur** de la variable : `'courses'`, `'loisirs'`, etc.

```js
counts[category] = (counts[category] ?? 0) + 1;
```

`?? 0` fait partir le compteur de 0 quand la catégorie n'existe pas encore. Sans lui, `undefined + 1` donne `NaN`.

</details>

**La fonction à écrire** : `sumByCategory`, dans `functions/categories.js`

<details>
<summary>Voir une solution</summary>

On ajoute le montant au lieu de 1. `?? 0` donne le point de départ de chaque catégorie.

```js
/**
 * Additionne les montants de chaque catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object} Un total par catégorie, par exemple { courses: -133 }
 */
export const sumByCategory = (transactions) => {
  const totals = {};
  for (const transaction of transactions) {
    const category = transaction.category;
    totals[category] = (totals[category] ?? 0) + transaction.amount;
  }
  return totals;
};
```

</details>

### Étape 5

**Trier**, dans `functions/sort.js`

```js
export const sortByAmount = (transactions) =>
  transactions.sort((a, b) => a.amount - b.amount);
```

Le résultat est bien trié. Mais le relevé d'origine, qui commençait par Salaire, commence maintenant par Loyer. Pourquoi ?

<details>
<summary>Voir la correction de l'erreur</summary>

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

**La fonction à écrire** : `getTopExpenses`, dans `functions/sort.js`

<details>
<summary>Voir une solution</summary>

On enchaîne trois étapes : trier, garder les dépenses, prendre les premières. Aucune ne modifie le relevé d'origine.

```js
/**
 * Donne les plus grosses dépenses, de la plus grosse à la plus petite.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {number} count - Le nombre de dépenses à garder
 * @returns {Object[]} Les dépenses trouvées, moins nombreuses si le relevé est court
 */
export const getTopExpenses = (transactions, count) =>
  sortByAmount(transactions)
    .filter((transaction) => transaction.amount < 0)
    .slice(0, count);
```

</details>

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
<summary>Voir la correction de l'erreur</summary>

À chaque tour, `includes` relit les libellés déjà trouvés : c'est une boucle dans une boucle, en **O(n²)**. Un `Set` garde des valeurs uniques et n'a pas besoin de tout relire : on passe en **O(n)**.

```js
const seen = new Set();
for (const transaction of transactions) {
  seen.add(transaction.label); // ignoré si déjà présent
}
return [...seen]; // on refait un tableau
```

</details>

**La fonction à écrire** : `getRepeatedLabels`, dans `functions/labels.js`

<details>
<summary>Voir une solution</summary>

Le premier `Set` retient les libellés déjà vus, le second ceux qui reviennent. Une seule boucle suffit : on reste en **O(n)**.

```js
/**
 * Liste les libellés présents plusieurs fois.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {string[]} Les libellés répétés, chacun une seule fois
 */
export const getRepeatedLabels = (transactions) => {
  const seen = new Set();
  const repeated = new Set();
  for (const transaction of transactions) {
    if (seen.has(transaction.label)) repeated.add(transaction.label);
    seen.add(transaction.label);
  }
  return [...repeated];
};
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
<summary>Voir la correction de l'erreur</summary>

JavaScript exécute le fichier de haut en bas, et un `const` n'est utilisable qu'**après** sa ligne. Il faut appeler la fonction après l'avoir déclarée, donc tout en bas du fichier.

</details>

**La fonction à écrire** : `printTransactions`, dans `index.js`

<details>
<summary>Voir une solution</summary>

Une boucle affiche chaque opération. Les deux appels sont à la fin, dans l'ordre d'affichage voulu.

```js
/**
 * Affiche chaque opération du relevé.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 */
const printTransactions = (transactions) => {
  console.log(`\n${TITLE}===== Le relevé =====${RESET}`);
  for (const transaction of transactions) {
    console.log(`${transaction.label} : ${VALUE}${transaction.amount} €${RESET}`);
  }
};

// Tout en bas du fichier
printTransactions(transactions);
printReport(transactions);
```

</details>

### Étape 8

**Un premier package**, dans `package.json`

```js
import chalk from 'chalk';
```

Le programme s'arrête : `Cannot find package 'chalk'`. Pourtant, le code est juste. Pourquoi ?

<details>
<summary>Voir la correction de l'erreur</summary>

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

**La fonction à écrire** : `formatStatus`, dans `index.js`

<details>
<summary>Voir une solution</summary>

Une condition choisit le texte et sa couleur. La fonction renvoie le texte, `printReport` l'affiche.

```js
/**
 * Donne l'état du compte, en couleur.
 *
 * @param {number} balance - Le solde, en euros
 * @returns {string} L'état prêt à afficher
 */
const formatStatus = (balance) =>
  balance < 0 ? chalk.red.bold('à découvert') : chalk.green('créditeur');

// Dans printReport, sous le solde
console.log(`État du compte : ${formatStatus(getBalance(transactions))}`);
```

</details>

### Les imports

Trois règles évitent la plupart des erreurs :

1. Le nom entre accolades est exactement celui qui est exporté.
2. Le chemin commence par `./`, qui désigne le dossier du fichier où l'on écrit l'import.
3. L'extension `.js` est obligatoire. Sans elle, Node affiche `Cannot find module`.

## À vous de jouer

1. Remettez une erreur dans un fichier, lancez le projet, puis corrigez-la sans regarder la correction.
2. Ajoutez trois opérations dans `data/transactions.js`. Prévoyez le nouveau bilan avant de lancer le programme.
3. Affichez dans le bilan les trois plus grosses dépenses et le total de chaque catégorie.
