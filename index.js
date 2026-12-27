// index.js

import { transactions } from './data/transactions.js';
import { sortByAmount } from './functions/sort.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 5 : trier le relevé =====${RESET}`);

const sorted = sortByAmount(transactions);
console.log(`Première ligne du relevé trié : ${VALUE}${sorted[0].label}${RESET}`);
console.log(`Première ligne du relevé d'origine : ${VALUE}${transactions[0].label}${RESET}`);
