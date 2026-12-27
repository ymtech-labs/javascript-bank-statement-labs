# Étape 5 : trier le relevé

On veut les plus grosses dépenses en premier, sans changer l'ordre du relevé d'origine.

**Fichier à corriger :** `functions/sort.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt
===== Étape 5 : trier le relevé =====
Première ligne du relevé trié : Loyer
Première ligne du relevé d'origine : Loyer
```

## Ce qu'on veut obtenir

```txt
===== Étape 5 : trier le relevé =====
Première ligne du relevé trié : Loyer
Première ligne du relevé d'origine : Salaire
```

## À vous de chercher

Le relevé d'origine commence par Salaire dans `data/transactions.js`. Pourquoi commence-t-il maintenant par Loyer ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 5](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-5).

Passez ensuite à l'étape suivante : `git switch step-6-labels`. Si Git refuse à cause de vos modifications, tapez `git restore .` pour les annuler, ou faites un commit pour les garder.
