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

/**
 * Liste les libellés présents plusieurs fois.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @returns {string[]} Les libellés répétés, chacun une seule fois
 */
export const getRepeatedLabels = (transactions) => {
  const seen = new Set();
  const repeated = new Set();
  for (const transaction of transactions) {
    if (seen.has(transaction.label)) repeated.add(transaction.label);
    seen.add(transaction.label);
  }
  return [...repeated];
};
