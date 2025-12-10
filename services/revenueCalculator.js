const calculateMonthlyRevenue = (deals = []) => {
  if (!Array.isArray(deals)) return 0;

  // Get current month & year
  const now = new Date();
  const currentMonth = now.getMonth(); // 0–11
  const currentYear = now.getFullYear();

  // Filter deals that are "Closed Won" and belong to this month
  const closedWonDeals = deals.filter((deal) => {
    if (deal.stage !== "Closed Won") return false;

    const createdDate = new Date(deal.createdAt || deal.createdDate);
    return (
      createdDate.getMonth() === currentMonth &&
      createdDate.getFullYear() === currentYear
    );
  });

  // Sum all amounts (convert string → number safely)
  const totalRevenue = closedWonDeals.reduce((sum, deal) => {
    const amount = Number(deal.amount) || 0;
    return sum + amount;
    // return sum + (parseFloat(deal.amount) || 0); // alternative
  }, 0);

  return {
    totalRevenue,
    month: now.toLocaleString("default", { month: "long" }),
    year: currentYear,
    closedWonCount: closedWonDeals.length,
  };
};

module.exports = calculateMonthlyRevenue;
