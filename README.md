# Étape 6 : les libellés sans doublon

On veut la liste des libellés, chacun une seule fois.

**Fichier à corriger :** `functions/labels.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Ce qui s'affiche

```txt
===== Étape 6 : les libellés sans doublon =====
Nombre de libellés : 7
Durée pour 20 000 opérations: 273.425ms
```

## Ce qu'on veut obtenir

```txt
===== Étape 6 : les libellés sans doublon =====
Nombre de libellés : 7
Durée pour 20 000 opérations: 3.366ms
```

Les durées changent d'un ordinateur à l'autre : regardez l'écart, pas les chiffres exacts.

## À vous de chercher

Le nombre de libellés est juste, mais le calcul est lent sur 20 000 opérations. Que fait `includes` à chaque tour de boucle ? Comment éviter ce travail ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 6](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-6).

Passez ensuite à l'étape suivante : `git switch step-7-report`. Si Git refuse à cause de vos modifications, tapez `git restore .` pour les annuler, ou faites un commit pour les garder.
