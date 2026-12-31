// index.js

import chalk from 'chalk';
import { transactions } from './data/transactions.js';
import { getBalance } from './functions/balance.js';
import { countByCategory } from './functions/categories.js';
import { getSmallestExpense } from './functions/expenses.js';
import { getLabels } from './functions/labels.js';

/**
 * Met un montant en couleur : rouge pour une dépense, vert pour un revenu.
 *
 * @param {number} amount - Le montant, en euros
 * @returns {string} Le montant prêt à afficher
 */
const formatAmount = (amount) =>
  amount < 0 ? chalk.red(`${amount} €`) : chalk.green(`${amount} €`);

/**
 * Donne l'état du compte, en couleur.
 *
 * @param {number} balance - Le solde, en euros
 * @returns {string} L'état prêt à afficher
 */
const formatStatus = (balance) =>
  balance < 0 ? chalk.red.bold('à découvert') : chalk.green('créditeur');

/**
 * Affiche chaque opération avec son montant en couleur.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 */
const printTransactions = (transactions) => {
  console.log(chalk.cyan.bold('\n===== Le relevé ====='));
  for (const transaction of transactions) {
    console.log(`${transaction.label} : ${formatAmount(transaction.amount)}`);
  }
};

/**
 * Affiche le bilan du compte dans le terminal.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 */
const printReport = (transactions) => {
  console.log(chalk.cyan.bold('\n===== Le bilan ====='));
  console.log(`Solde du compte : ${formatAmount(getBalance(transactions))}`);
  console.log(`État du compte : ${formatStatus(getBalance(transactions))}`);
  console.log(`Plus petite dépense : ${formatAmount(getSmallestExpense(transactions))}`);
  console.log('Opérations par catégorie :', countByCategory(transactions));
  console.log(`Libellés sans doublon : ${getLabels(transactions).join(', ')}`);
};

printTransactions(transactions);
printReport(transactions);
