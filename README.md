# Étape 7 : le bilan

On veut afficher tous les résultats des étapes précédentes.

**Fichier à corriger :** `index.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt


ReferenceError: Cannot access 'printReport' before initialization
```

## Ce qu'on veut obtenir

```txt
===== Le bilan du compte =====
Solde du compte : 1022 €
Plus petite dépense : -6 €
Opérations par catégorie : { revenus: 2, logement: 1, courses: 3, loisirs: 2 }
Libellés sans doublon : Salaire, Loyer, Carrefour, Netflix, Remboursement Sam, Cinéma, Boulangerie
```

## À vous de chercher

La fonction `printReport` existe bien dans le fichier. Pourquoi le programme dit-il qu'on ne peut pas encore l'utiliser ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 7](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-7).

C'était la dernière étape. Revenez sur la branche principale : `git switch master`. Si Git refuse à cause de vos modifications, tapez `git restore .` pour les annuler, ou faites un commit pour les garder.
