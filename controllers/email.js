const asyncHandler = require("../middleWares/asyncHandler");
const { createAttachment } = require("../repositories/attachments");
const { createEmail, getAllEmails } = require("../repositories/email");
const transporter = require("../utils/emailSender");
const ErrorResponse = require("../utils/errorResponse");

// GET all emails
const getEmails = asyncHandler(async (req, res) => {
  const { search, module, leadId, dealId } = req.query;

  const data = await getAllEmails({
    search: search || undefined,
    module: module || undefined,
    leadId: leadId || undefined,
    dealId: dealId || undefined,
  });

  res.status(200).json({
    data: data.rows,
  });
});

const createemail = asyncHandler(async (req, res, next) => {
  const { subject, cc, bcc, body, module, userId, leadId, recipients, dealId } =
    req.body;

  // Prepare email data for database
  const emailData = {
    subject,
    body,
    module,
    userId,
    leadId,
    dealId,
    file:
      req.files && req.files.length > 0
        ? req.files.map((f) => f.originalname).join(", ")
        : "No files attached",
    recipients: Array.isArray(recipients) ? recipients.join(", ") : recipients,
    cc: cc ? (Array.isArray(cc) ? cc.join(", ") : cc) : null,
    bcc: bcc ? (Array.isArray(bcc) ? bcc.join(", ") : bcc) : null,
  };

  // Prepare email options for sending
  const mailOptions = {
    to: emailData.recipients,
    subject,
    text: body,
  };

  // Add CC/BCC
  if (emailData.cc) mailOptions.cc = emailData.cc;
  if (emailData.bcc) mailOptions.bcc = emailData.bcc;

  try {
    // First create the email record to get emailId
    const emailRecord = await createEmail(emailData);

    // Handle file attachments and save to attachments table
    let attachmentRecords = [];
    if (req.files && req.files.length > 0) {
      // Prepare attachments for email sending
      mailOptions.attachments = req.files.map((file) => {
        if (file.buffer) {
          return {
            filename: file.originalname,
            content: file.buffer,
            contentType: file.mimetype,
          };
        } else {
          return {
            filename: file.originalname,
            path: file.path,
            contentType: file.mimetype,
          };
        }
      });

      const attachmentPromises = req.files.map(async (file) => {
        const baseUrl = `${req.protocol}://${req.get("host")}`;
        const fileUrl = file.filename
          ? `${baseUrl}/files/photos/${file.filename}`
          : `${baseUrl}/uploads/${file.originalname}`;

        const attachmentData = {
          file_name: file.originalname,
          file_url: fileUrl,
          module: module,
          recordId: leadId, 
          uploadedBy: userId,
          emailId: emailRecord.id, 
        };

        return await createAttachment(attachmentData);
      });

      attachmentRecords = await Promise.all(attachmentPromises);
    }

    // Send email with attachments
    await transporter.sendMail(mailOptions);

    res.status(201).json({
      message: "Email sent successfully",
      data: {
        email: emailRecord,
        attachments: attachmentRecords,
      },
    });
  } catch (err) {
    console.error("Email send failed:", err);
    return next(new ErrorResponse("Email sending failed", 500));
  }
});
module.exports = {
  getEmails,
  createemail,
};
