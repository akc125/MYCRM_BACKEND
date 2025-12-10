const {getMonthlyAndYearlyDealData} = require("./getMonthlyDeal");
const calculateMonthlyRevenue = require("./revenueCalculator");
const getTeamPerformance = require("./teamPerformance");

const getCountLead = (lead, deal, user) => {
  if (!Array.isArray(lead))
    return {
      total_leads: 0,
      qualified_leads_percentage: 0,
      qualified_count: 0,
    };
  const convertedLead = lead.filter((u) => u.leadStatus == "Converted");
  const QualifiedLead = lead.filter((u) => u.leadStatus == "Qualified");
  const newLeads = lead.filter((u) => u.leadStatus == "New");
  const Proposal = deal.filter((u) => u.stage == "Proposal Sent");
  const Negotiation = deal.filter((u) => u.stage == "Negotiation");
  const ClosedWon = deal.filter((u) => u.stage == "Closed Won");
  const ClosedLost = deal.filter((u) => u.stage == "Closed Lost");
  const nonClosedDeals = deal.filter(
    (u) => u.stage !== "Closed Won" && u.stage !== "Closed Lost"
  );
  const leadTotal = lead.length - convertedLead.length;
  const dealTotal = deal.length;
  const noneNewLeads = leadTotal - newLeads.length;
  const revenue = calculateMonthlyRevenue(deal);
  const monthlySalesReport = getMonthlyAndYearlyDealData(deal);
  const perfomanceReport = getTeamPerformance(user);

  const Qualified_percentage = QualifiedLead
    ? (QualifiedLead.length * 100) / leadTotal
    : 0;
  const contactedLeadPercentage = noneNewLeads
    ? (noneNewLeads * 100) / leadTotal
    : 0;
  const ProposalPrc = Proposal ? (Proposal.length * 100) / dealTotal : 0;
  const NegotiationPrc = Negotiation
    ? (Negotiation.length * 100) / dealTotal
    : 0;
  const ClosedWonPrc = ClosedWon ? (ClosedWon.length * 100) / dealTotal : 0;
  const ClosedLostPrc = ClosedLost ? (ClosedLost.length * 100) / dealTotal : 0;
  return {
    total_leads: leadTotal,
    active_deals: nonClosedDeals.length,
    closed_deals: ClosedLost.length + ClosedWon.length,
    monthly_revenue: revenue,
    conversionData: [
      {
        label: "Contact",
        value: contactedLeadPercentage.toFixed(2),
        color: "#6C63FF",
      },
      {
        label: "Qualified Lead",
        value: Qualified_percentage.toFixed(2),
        color: "#3DD598",
      },
      {
        label: "Proposal Sent",
        value: ProposalPrc.toFixed(2),
        color: "#FFC542",
      },
      {
        label: "Negotiation",
        value: NegotiationPrc.toFixed(2),
        color: "#FF6B6B",
      },
      { label: "Closed Won", value: ClosedWonPrc.toFixed(2), color: "#4ECDC4" },
      {
        label: "Closed Lost",
        value: ClosedLostPrc.toFixed(2),
        color: "#FF4D4F",
      },
    ],
    salesReport: monthlySalesReport,
    teamPerformance: perfomanceReport,
  };
};

module.exports = getCountLead;
