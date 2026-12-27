// index.js

import { transactions } from './data/transactions.js';
import { getBalance } from './functions/balance.js';
import { countByCategory } from './functions/categories.js';
import { getSmallestExpense } from './functions/expenses.js';
import { getLabels } from './functions/labels.js';
import { RESET, TITLE, VALUE } from './utils/colors.js';

/**
 * Affiche le bilan du compte dans le terminal.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 */
const printReport = (transactions) => {
  console.log(`\n${TITLE}===== Le bilan du compte =====${RESET}`);
  console.log(`Solde du compte : ${VALUE}${getBalance(transactions)} €${RESET}`);
  console.log(`Plus petite dépense : ${VALUE}${getSmallestExpense(transactions)} €${RESET}`);
  console.log('Opérations par catégorie :', countByCategory(transactions));
  console.log(`Libellés sans doublon : ${VALUE}${getLabels(transactions).join(', ')}${RESET}`);
};

printReport(transactions);
