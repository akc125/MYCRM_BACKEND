const getTeamPerformance = (users) => {
  if (!Array.isArray(users)) return [];

  // Get current and previous months
  const now = new Date();
  const currentMonth = now.getMonth(); // 0-11
  const prevMonth = (currentMonth - 1 + 12) % 12;

  return users.map((user) => {
    const name = `${user.firstName} ${user.lastName}`;

    // Active leads (not converted)
    const active =
      user.OwnedLeads?.filter((lead) => lead.leadStatus !== "Converted")
        .length || 0;

    // Closed deals
    const closedDeals =
      user.ownedDeals?.filter((deal) => deal.stage === "Closed Won") || [];

    const closed = closedDeals.length;

    // Total revenue (sum of Closed Won amounts)
    const revenue = closedDeals.reduce(
      (sum, deal) => sum + Number(deal.amount || 0),
      0
    );

    // Revenue by month (to calculate change %)
    const revenueByMonth = closedDeals.reduce((acc, deal) => {
      const month = new Date(deal.createdDate).getMonth();
      acc[month] = (acc[month] || 0) + Number(deal.amount || 0);
      return acc;
    }, {});

    const currentRevenue = revenueByMonth[currentMonth] || 0;
    const prevRevenue = revenueByMonth[prevMonth] || 0;

    let change = "0%";
    if (prevRevenue > 0) {
      const changePercent =
        ((currentRevenue - prevRevenue) / prevRevenue) * 100;
      change = (changePercent >= 0 ? "+" : "") + changePercent.toFixed(1) + "%";
    } else if (currentRevenue > 0) {
      change = "+100%";
    }

    return {
      name,
      active,
      closed,
      revenue,
      change,
    };
  });
};
module.exports = getTeamPerformance;
