// index.js

import { transactions } from './data/transactions.js';
import { getSmallestExpense } from './functions/expenses.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 3 : la plus petite dépense =====${RESET}`);

console.log(`Plus petite dépense trouvée : ${VALUE}${getSmallestExpense(transactions)} €${RESET}`);
console.log(`Avec un relevé vide : ${VALUE}${getSmallestExpense([])}${RESET}`);
