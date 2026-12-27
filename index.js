// index.js

import { transactions } from './data/transactions.js';
import { getLabels } from './functions/labels.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

console.log(`\n${TITLE}===== Étape 6 : les libellés sans doublon =====${RESET}`);

console.log(`Nombre de libellés : ${VALUE}${getLabels(transactions).length}${RESET}`);

const many = Array.from({ length: 20000 }, (_, i) => ({ label: `Achat ${i}` }));

console.time('Durée pour 20 000 opérations');
getLabels(many);
console.timeEnd('Durée pour 20 000 opérations');
