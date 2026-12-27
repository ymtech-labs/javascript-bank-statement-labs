// functions/labels.js
/**
 * Liste les libellés, sans doublon.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {string[]} Les libellés
 */
export const getLabels = (transactions) => {
  const labels = [];
  for (const transaction of transactions) {
    if (!labels.includes(transaction.label)) labels.push(transaction.label);
  }
  return labels;
};
