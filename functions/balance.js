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
