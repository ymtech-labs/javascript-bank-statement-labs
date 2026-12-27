// functions/sort.js
/**
 * Trie les opérations, de la plus grosse dépense au plus gros revenu.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object[]} Les opérations triées
 */
export const sortByAmount = (transactions) =>
  transactions.sort((a, b) => a.amount - b.amount);
