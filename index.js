// index.js

import { transactions } from './data/transactions.js';
import { filterByCategory, findByLabel, getAmountLabel } from './functions/search.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 2 : chercher et filtrer =====${RESET}`);

console.log('find, libellé « Amazon » :', findByLabel(transactions, 'Amazon'));
console.log('filter, catégorie « voyages » :', filterByCategory(transactions, 'voyages'));
console.log(`Sans préciser de catégorie, opérations trouvées : ${VALUE}${filterByCategory(transactions).length}${RESET}`);
console.log(`Recherche de « Loyer » → ${VALUE}${getAmountLabel(transactions, 'Loyer')}${RESET}`);
console.log(`Recherche de « Amazon » → ${VALUE}${getAmountLabel(transactions, 'Amazon')}${RESET}`);
