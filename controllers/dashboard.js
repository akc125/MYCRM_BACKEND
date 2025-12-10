const asyncHandler = require("../middleWares/asyncHandler");
const { getAllDeals } = require("../repositories/deals");
const { getAllLeads } = require("../repositories/leads");
const { getUser } = require("../repositories/user");
const getCountLead = require("../services/leadCount");
const getTeamPerformance = require("../services/teamPerformance");

const centralData = asyncHandler(async (req, res) => {
  const { limit } = req.query;
  const [leadsData, dealsData, userData] = await Promise.all([
    getAllLeads({ limit: limit }),
    getAllDeals({ limit: limit }),
    getUser({}),
  ]);
  data = getCountLead(leadsData.rows, dealsData.rows, userData);

  res.status(200).json({
    data: data,
  });
});

module.exports = {
  centralData,
};
