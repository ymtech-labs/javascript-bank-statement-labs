// functions/search.js
/**
 * Cherche une opération par son libellé.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} label - Le libellé recherché
 */
export const findByLabel = (transactions, label) =>
  transactions.find((transaction) => transaction.label === label);

/**
 * Garde les opérations d'une catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} [category] - La catégorie à garder
 * @returns {Object[]} Un nouveau tableau
 */
export const filterByCategory = (transactions, category = 'courses') =>
  transactions.filter((transaction) => transaction.category === category);

/**
 * Prépare le texte à afficher pour une opération.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} label - Le libellé recherché
 * @returns {string} Le libellé et son montant
 */
export const getAmountLabel = (transactions, label) => {
  const transaction = findByLabel(transactions, label);
  return `${transaction.label} : ${transaction.amount} €`;
};
