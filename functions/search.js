// functions/search.js
/**
 * Cherche une opération par son libellé.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} label - Le libellé recherché
 * @returns {Object | undefined} La première opération trouvée, ou undefined
 */
export const findByLabel = (transactions, label) =>
  transactions.find((transaction) => transaction.label === label);

/**
 * Garde les opérations d'une catégorie.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} [category='courses'] - La catégorie à garder
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const filterByCategory = (transactions, category = 'courses') =>
  transactions.filter((transaction) => transaction.category === category);

/**
 * Prépare le texte à afficher pour une opération.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} label - Le libellé recherché
 * @returns {string} Le libellé et son montant, ou un message si l'opération n'existe pas
 */
export const getAmountLabel = (transactions, label) => {
  const transaction = findByLabel(transactions, label);
  if (transaction === undefined) return 'Opération introuvable';
  return `${transaction.label} : ${transaction.amount} €`;
};

/**
 * Cherche les opérations dont le libellé contient un texte.
 *
 * @param {Object[]} transactions - Les opérations du relevé
 * @param {string} text - Le texte recherché, en majuscules ou en minuscules
 * @returns {Object[]} Un nouveau tableau, vide si rien ne correspond
 */
export const searchByText = (transactions, text) => {
  const search = text.toLowerCase();
  return transactions.filter((transaction) => transaction.label.toLowerCase().includes(search));
};
