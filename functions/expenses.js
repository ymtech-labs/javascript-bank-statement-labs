// functions/expenses.js
/**
 * Garde seulement les dépenses.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object[]} Les opérations négatives
 */
const getExpenses = (transactions) =>
  transactions.filter((transaction) => transaction.amount < 0);

/**
 * Cherche la plus petite dépense, donc la plus proche de zéro.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {number | null} Le montant trouvé, ou null s'il n'y a aucune dépense
 */
export const getSmallestExpense = (transactions) => {
  const expenses = getExpenses(transactions);
  if (expenses.length === 0) return null;

  let max = expenses[0].amount;
  for (const expense of expenses) {
    if (expense.amount > max) max = expense.amount;
  }
  return max;
};
