# Étape 7 : le bilan

On veut afficher tous les résultats des étapes précédentes.

**Niveau :** 🟡 MEDIUM

**Fichier à corriger :** `index.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt


ReferenceError: Cannot access 'printReport' before initialization
```

### Ce qu'on veut obtenir

```txt
===== Le bilan du compte =====
Solde du compte : 1022 €
Plus petite dépense : -6 €
Opérations par catégorie : { revenus: 2, logement: 1, courses: 3, loisirs: 2 }
Libellés sans doublon : Salaire, Loyer, Carrefour, Netflix, Remboursement Sam, Cinéma, Boulangerie
```

### À vous de chercher

La fonction `printReport` existe bien dans le fichier. Pourquoi le programme dit-il qu'on ne peut pas encore l'utiliser ?

## Partie 2 : écrire une fonction

Dans `index.js`, écrivez `printTransactions(transactions)`, qui affiche un titre, puis chaque opération sur une ligne. Appelez-la **avant** le bilan.

Vous devez obtenir :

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

===== Le bilan du compte =====
...
```

### Points d'attention

- Cette fonction affiche, elle ne renvoie rien
- Déclarez les deux fonctions, puis appelez-les tout en bas du fichier
- Un titre s'écrit comme dans `printReport`, avec `TITLE` et `RESET`

### Bonus

Ajoutez au bilan les fonctions que vous avez écrites aux étapes précédentes.

## Vérifier et continuer

Comparez avec la [correction de l'étape 7](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-7), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 7"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-8-chalk
```
