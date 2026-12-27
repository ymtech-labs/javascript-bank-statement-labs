// index.js

import { transactions } from './data/transactions.js';
import { countByCategory } from './functions/categories.js';
import { RESET, TITLE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 4 : compter par catégorie =====${RESET}`);

console.log('Opérations par catégorie :', countByCategory(transactions));
