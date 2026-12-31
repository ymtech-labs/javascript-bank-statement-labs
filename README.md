# Étape 6 : les libellés sans doublon

On veut la liste des libellés, chacun une seule fois.

**Niveau :** 🔴 HARD

**Fichier à corriger :** `functions/labels.js`

## Lancer le programme

```bash
npm run dev
```

Le programme se relance à chaque enregistrement. `Ctrl` + `C` pour l'arrêter.

## Partie 1 : trouver l'erreur

### Ce qui s'affiche

```txt
===== Étape 6 : les libellés sans doublon =====
Nombre de libellés : 7
Durée pour 20 000 opérations: 273.425ms
```

### Ce qu'on veut obtenir

```txt
===== Étape 6 : les libellés sans doublon =====
Nombre de libellés : 7
Durée pour 20 000 opérations: 3.366ms
```

Les durées changent d'un ordinateur à l'autre : regardez l'écart, pas les chiffres exacts.

### À vous de chercher

Le nombre de libellés est juste, mais le calcul est lent sur 20 000 opérations. Que fait `includes` à chaque tour de boucle ? Comment éviter ce travail ?

## Partie 2 : écrire une fonction

Écrivez et exportez `getRepeatedLabels(transactions)`, qui renvoie les libellés présents **plusieurs fois**, chacun une seule fois. Une seule boucle, sans `includes` ni `filter`.

Pour la tester, remplacez l'import dans `index.js` :

```js
import { getLabels, getRepeatedLabels } from './functions/labels.js';
```

Puis ajoutez à la fin du fichier :

```js
console.log('Libellés répétés :', getRepeatedLabels(transactions));
console.log('Présent trois fois :', getRepeatedLabels([{ label: 'Bus' }, { label: 'Bus' }, { label: 'Bus' }]));
```

Vous devez obtenir :

```txt
Libellés répétés : [ 'Carrefour' ]
Présent trois fois : [ 'Bus' ]
```

### Points d'attention

- `seen.has(label)` répond « déjà vu ? » sans relire toute la liste
- Un seul `Set` ne suffit pas : l'un retient ce qu'on a vu, l'autre ce qui se répète
- Un libellé présent trois fois ne doit apparaître qu'une fois dans le résultat

### Bonus

Mesurez votre fonction avec `many`, comme dans `index.js`. Reste-t-elle rapide sur 20 000 opérations ?

## Vérifier et continuer

Comparez avec la [correction de l'étape 6](https://github.com/ymtech-labs/javascript-bank-statement-labs#étape-6), puis envoyez votre travail sur votre fork :

```bash
git add .
git commit -m "feat: complete step 6"
git push
```

Passez ensuite à l'étape suivante, où celle-ci est déjà faite :

```bash
git switch step-7-report
```
