// utils/salesData.js

function getMonthlyAndYearlyDealData(deals) {
  const monthlyMap = {};
  const yearlyMap = {};

  deals.forEach((deal) => {
    const amount = parseFloat(deal.amount) || 0;
    const createdDate = new Date(deal.createdDate);

    // Skip invalid dates
    if (isNaN(createdDate)) return;

    const monthKey = createdDate.toLocaleString("default", { month: "short" });
    const yearKey = createdDate.getFullYear().toString();

    // Initialize monthly aggregation
    if (!monthlyMap[monthKey]) monthlyMap[monthKey] = { actual_amount: 0, expected_total: 0 };
    // Initialize yearly aggregation
    if (!yearlyMap[yearKey]) yearlyMap[yearKey] = { actual_amount: 0, expected_total: 0 };

    // Actual revenue: only Closed Won
    if (deal.stage === "Closed Won") {
      monthlyMap[monthKey].actual_amount += amount;
      yearlyMap[yearKey].actual_amount += amount;
    }

    // Expected revenue: include all open deals + Closed Won, exclude Closed Lost
    if (deal.stage !== "Closed Lost") {
      monthlyMap[monthKey].expected_total += amount;
      yearlyMap[yearKey].expected_total += amount;
    }
  });

  // Convert maps to sorted arrays
  const monthOrder = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const monthlyData = Object.keys(monthlyMap)
    .sort((a, b) => monthOrder.indexOf(a) - monthOrder.indexOf(b))
    .map((month) => ({
      month,
      actual_amount: monthlyMap[month].actual_amount,
      expected_total: monthlyMap[month].expected_total,
    }));

  const yearlyData = Object.keys(yearlyMap)
    .sort((a, b) => parseInt(a) - parseInt(b))
    .map((year) => ({
      year,
      actual_amount: yearlyMap[year].actual_amount,
      expected_total: yearlyMap[year].expected_total,
    }));

  return { monthlyData, yearlyData };
}

module.exports = { getMonthlyAndYearlyDealData };
