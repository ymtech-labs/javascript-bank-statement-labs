// functions/sort.js
/**
 * Trie les opérations, de la plus grosse dépense au plus gros revenu.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object[]} Une copie triée : le relevé d'origine ne change pas
 */
export const sortByAmount = (transactions) =>
  transactions.toSorted((a, b) => a.amount - b.amount);

/**
 * Donne les plus grosses dépenses, de la plus grosse à la plus petite.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {number} count - Le nombre de dépenses à garder
 * @returns {Object[]} Les dépenses trouvées, moins nombreuses si le relevé est court
 */
export const getTopExpenses = (transactions, count) =>
  sortByAmount(transactions)
    .filter((transaction) => transaction.amount < 0)
    .slice(0, count);
