// functions/categories.js
/**
 * Compte les opérations de chaque catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object} Un compteur par catégorie, par exemple { courses: 3 }
 */
export const countByCategory = (transactions) => {
  const counts = {};
  for (const transaction of transactions) {
    const category = transaction.category;
    counts[category] = (counts[category] ?? 0) + 1;
  }
  return counts;
};

/**
 * Additionne les montants de chaque catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {Object} Un total par catégorie, par exemple { courses: -133 }
 */
export const sumByCategory = (transactions) => {
  const totals = {};
  for (const transaction of transactions) {
    const category = transaction.category;
    totals[category] = (totals[category] ?? 0) + transaction.amount;
  }
  return totals;
};
