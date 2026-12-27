// index.js

import { transactions } from './data/transactions.js';
import { getBalance } from './functions/balance.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 1 : le solde =====${RESET}`);

const result = getBalance(transactions);
console.log(`Après l'appel, result vaut : ${VALUE}${result}${RESET}`);
