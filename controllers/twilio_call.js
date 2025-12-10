const twilio = require("twilio");

const accountSid = process.env.TWILIO_ACCOUNT_SID; 
const authToken = process.env.TWILIO_AUTH_TOKEN;  
const TWILIO_NUMBER = process.env.TWILIO_NUMBER;  

const client = twilio(accountSid, authToken);


const makeCall = async (req, res) => {
  try {
    const { agentNumber, clientNumber } = req.body;
    if (!agentNumber || !clientNumber) {
      return res.status(400).json({ message: "agentNumber and clientNumber required" });
    }

    const call = await client.calls.create({
      twiml: `<Response><Dial>${clientNumber}</Dial></Response>`,
      to: agentNumber,     
      from: TWILIO_NUMBER,   
    });

    res.status(200).json({ message: "Call initiated", callSid: call.sid });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to make call", error: error.message });
  }
};

module.exports = { makeCall };
