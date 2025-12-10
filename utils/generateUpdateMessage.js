// utils/generateDealUpdateMessage.js
function generateDealUpdateMessage(oldDeal, newDeal) {
  const changedFields = [];

  for (const key in newDeal) {
    if (Object.hasOwn(newDeal, key)) {
      // Ignore unchanged fields and timestamps
      if (["updatedAt", "createdAt"].includes(key)) continue;

      const oldValue = oldDeal[key];
      const newValue = newDeal[key];

      // Compare values (convert dates/objects to string for consistency)
      const oldStr = oldValue ? oldValue.toString() : "";
      const newStr = newValue ? newValue.toString() : "";

      if (oldStr !== newStr) {
        changedFields.push(`${key} changed from "${oldStr}" to "${newStr}"`);
      }
    }
  }

  if (changedFields.length === 0) {
    return `No changes detected for deal "${oldDeal.dealName}"`;
  }

  return `Deal "${oldDeal.dealName}" updated: ${changedFields.join(", ")}`;
}

module.exports = generateDealUpdateMessage;
