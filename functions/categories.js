// functions/categories.js
/**
 * Compte les opérations de chaque catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object} Les compteurs
 */
export const countByCategory = (transactions) => {
  const counts = {};
  for (const transaction of transactions) {
    const category = transaction.category;
    counts.category = (counts.category ?? 0) + 1;
  }
  return counts;
};
