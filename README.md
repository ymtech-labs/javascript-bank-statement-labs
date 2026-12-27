# Étape 8 : un premier package

Jusqu'ici, `utils/colors.js` contenait des codes difficiles à retenir, comme `\x1b[33m`. On les remplace par `chalk`, un outil publié sur npm : rouge pour une dépense, vert pour un revenu.

**Fichier à regarder :** `package.json`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt
Error [ERR_MODULE_NOT_FOUND]: Cannot find package 'chalk'
```

## Ce qu'on veut obtenir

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

## À vous de chercher

Le code de `index.js` est juste. Pourquoi `'chalk'` s'écrit-il sans `./` ni `.js` ? Que manque-t-il pour que Node le trouve ?

Quand le programme marche, tapez `git status` : qu'est-ce qui a changé dans le projet ? Le fichier `utils/colors.js` sert-il encore ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 8](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-8).

C'était la dernière étape. Gardez votre travail avec un commit, puis revenez sur la branche principale, qui contient le projet final :

```bash
git add .
git commit -m "build: install chalk"
git switch main
```
