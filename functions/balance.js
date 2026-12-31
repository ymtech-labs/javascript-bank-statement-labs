// functions/balance.js
/**
 * Calcule le solde du compte.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {number} Le solde, en euros
 */
export const getBalance = (transactions) => {
  let balance = 0;
  for (const transaction of transactions) {
    balance += transaction.amount;
  }
  return balance;
};

/**
 * Calcule le total des dépenses.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {number} Le total, négatif, ou 0 s'il n'y a aucune dépense
 */
export const getTotalExpenses = (transactions) => {
  let total = 0;
  for (const transaction of transactions) {
    if (transaction.amount < 0) total += transaction.amount;
  }
  return total;
};
