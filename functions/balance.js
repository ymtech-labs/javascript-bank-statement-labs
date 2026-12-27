// functions/balance.js
/**
 * Calcule le solde du compte.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 */
export const getBalance = (transactions) => {
  let balance = 0;
  for (const transaction of transactions) {
    balance += transaction.amount;
  }
  console.log(`Dans la fonction, balance vaut : ${balance}`);
};
