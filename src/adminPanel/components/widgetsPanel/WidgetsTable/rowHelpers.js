const dateFormatter = new Intl.DateTimeFormat(window.navigator.language, {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

/**
 * @param {number} modified  Unix timestamp in seconds
 * @returns {string}
 */
export const formatUpdated = (modified) =>
  dateFormatter.format(new Date(modified * 1000));

/**
 * @param {object} row
 * @returns {{label: string, tone: string}} availability, spelled out
 */
export const statusOf = (row) => {
  if (!row.integration) {
    return { label: "Not integrated", tone: "warning" };
  }
  if (row.available !== 1) {
    return { label: "Not published", tone: "error" };
  }
  return { label: "Published", tone: "success" };
};
