# Étape 3 : la plus petite dépense

Les dépenses sont des nombres négatifs. La plus petite est donc la plus proche de zéro.

**Fichier à corriger :** `functions/expenses.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt
===== Étape 3 : la plus petite dépense =====
Plus petite dépense trouvée : 0 €
Avec un relevé vide : 0
```

## Ce qu'on veut obtenir

```txt
===== Étape 3 : la plus petite dépense =====
Plus petite dépense trouvée : -6 €
Avec un relevé vide : null
```

## À vous de chercher

Cherchez vous-même la plus petite dépense dans `data/transactions.js`. Pourquoi le programme affiche-t-il `0`, qui n'est même pas dans le relevé ? Et que faut-il renvoyer quand le relevé est vide ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 3](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-3).

Passez ensuite à l'étape suivante : `git switch step-4-categories`. Si Git refuse à cause de vos modifications, tapez `git restore .` pour les annuler, ou faites un commit pour les garder.
