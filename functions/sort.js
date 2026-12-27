// functions/sort.js
/**
 * Trie les opérations, de la plus grosse dépense au plus gros revenu.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object[]} Une copie triée : le relevé d'origine ne change pas
 */
export const sortByAmount = (transactions) =>
  transactions.toSorted((a, b) => a.amount - b.amount);
