const asyncHandler = require("../middleWares/asyncHandler");
const { getAllCallLogs } = require("../repositories/callLog");
const { getAllDeals } = require("../repositories/deals");
const { getAllEmails } = require("../repositories/email");
const { getAllLeads } = require("../repositories/leads");
const { getAllMeetings } = require("../repositories/meetings");
const { getAllNote } = require("../repositories/notes");
const { getAllTasks } = require("../repositories/task");

const centralSearch = asyncHandler(async (req, res) => {
  const { search } = req.query;

  const [
    leadsData,
    dealsData,
    callLogsData,
    emailsData,
    meetingsData,
    notesData,
    tasksData,
  ] = await Promise.all([
    getAllLeads({ search }),
    getAllDeals({ search }),
    getAllCallLogs({ search }),
    getAllEmails({ search }),
    getAllMeetings({ search }),
    getAllNote({ search }),
    getAllTasks({ search }),
  ]);

  const leads = leadsData.rows.map((lead) => ({
    type: "lead",
    id: lead.id,
    name: `${lead.firstName} ${lead.lastName}`,
    status: lead.leadStatus,
    phone: lead.phoneNumber,
    owners: lead.contactOwners.map((o) => `${o.firstName} ${o.lastName}`),
  }));

  const deals = dealsData.rows.map((deal) => ({
    type: "deal",
    id: deal.id,
    name: deal.dealName,
    amount: deal.amount,
    stage: deal.stage,
    owners: deal.dealOwners.map((o) => `${o.firstName} ${o.lastName}`),
  }));

  const notes = notesData.rows.map((note) => ({
    type: "note",
    id: note.id,
    byUser: `${note.User.firstName} ${note.User.lastName}`,
    forLead: note.Lead ? `${note.Lead.firstName} ${note.Lead.lastName}` : null,
    forDeal: note.Deal ? note.Deal.dealName : null, // fixed
  }));

  const emails = emailsData.rows.map((email) => ({
    type: "email",
    id: email.id,
    loggedBy: `${email.User.firstName} ${email.User.lastName}`,
    forLead: email.Lead
      ? `${email.Lead.firstName} ${email.Lead.lastName}`
      : null,
    forDeal: email.Deal ? email.Deal.dealName : null, 
  }));
  const calls = callLogsData.rows.map((call) => ({
    type: "call",
    id: call.id,
    fromUser: call.User
      ? `${call.User.firstName} ${call.User.lastName || ""}`.trim()
      : null,
    toLead: call.Lead ? call.Lead.firstName : null,
    toDeal: call.Deal ? call.Deal.name : null,
    createdAt: call.createdAt,
  }));

  const tasks = tasksData.rows.map((task) => ({
    type: "task",
    id: task.id,
    assignedTo: task.assignee ? `${task.assignee.firstName}` : null,
    forLead: task.Lead ? `${task.Lead.firstName} ${task.Lead.lastName}` : null,
    forDeal: task.Deal ? task.Deal.dealName : null, // fixed
  }));

  const meetings = meetingsData.rows.map((meeting) => ({
    type: "meeting",
    id: meeting.id,
    creator: meeting.creator
      ? `${meeting.creator.firstName} ${meeting.creator.lastName || ""}`.trim()
      : null,
    withLead: meeting.Lead ? meeting.Lead.firstName : null,
    withDeal: meeting.Deal ? meeting.Deal.name : null,
    startDate: meeting.startDate,
    startTime: meeting.startTime,
  }));

  const combinedResults = [
    ...leads,
    ...deals,
    ...notes,
    ...emails,
    ...calls,
    ...tasks,
    ...meetings,
  ];

  res.status(200).json({
    totalResults: combinedResults.length,
    results: combinedResults,
  });
});

module.exports = {
  centralSearch,
};
