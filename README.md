# Étape 8 : un premier package

Jusqu'ici, `utils/colors.js` contenait des codes difficiles à retenir, comme `\x1b[33m`. On les remplace par `chalk`, un outil publié sur npm : rouge pour une dépense, vert pour un revenu.

**Niveau :** 🟢 EASY

**Fichier à regarder :** `package.json`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'chalk'
```

### Ce qu'on veut obtenir

Les montants doivent être en couleur dans le terminal.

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

### À vous de chercher

Le code de `index.js` est juste. Pourquoi `'chalk'` s'écrit-il sans `./` ni `.js` ? Que manque-t-il pour que Node le trouve ?

Quand le programme marche, tapez `git status` : qu'est-ce qui a changé dans le projet ? Le fichier `utils/colors.js` sert-il encore ?

## Partie 2 : écrire une fonction

Dans `index.js`, écrivez `formatStatus(balance)`, qui renvoie `créditeur` en vert si le solde est positif ou nul, et `à découvert` en rouge et en gras s'il est négatif. Affichez le résultat sous le solde, dans le bilan.

Vous devez obtenir :

```txt
Solde du compte : 1022 €
État du compte : créditeur
Plus petite dépense : -6 €
```

### Points d'attention

- Regardez comment `formatAmount` utilise `chalk`
- `chalk.red.bold('texte')` combine une couleur et un style
- Pour tester le rouge, appelez aussi `formatStatus(-10)`, puis retirez cette ligne

### Bonus

Cherchez dans la [documentation de chalk](https://github.com/chalk/chalk) comment souligner les titres.

## Vérifier et continuer

Comparez avec la [correction de l'étape 8](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-8), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "build: install chalk"
git push
```

C'était la dernière étape. Le projet final est sur la branche principale : `git switch main`, puis `npm install`.
