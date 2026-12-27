// functions/labels.js
/**
 * Liste les libellés, sans doublon.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {string[]} Les libellés
 */
export const getLabels = (transactions) => {
  const seen = new Set();
  for (const transaction of transactions) {
    seen.add(transaction.label);
  }
  return [...seen];
};
