// const postmark = require("postmark");

// module.exports = async function handler(req, res) {
//   try {
//     if (req.method !== "POST") {
//       return res.status(405).json({ message: "Method not allowed" });
//     }

//     if (!process.env.POSTMARK_API_KEY) {
//       return res.status(500).json({ message: "Missing POSTMARK_API_KEY" });
//     }

//     const { name, email, phone, subject, message } = req.body || {};

//     if (!name || !email || !phone || !subject || !message) {
//       return res.status(400).json({ message: "Missing fields" });
//     }

//     const client = new postmark.ServerClient(process.env.POSTMARK_API_KEY);

//     await client.sendEmail({
//       From: "info@acuitus-duo.co.ke",
//       To: "gillohsylvia48@gmail.com",
//       Subject: "MESSAGE FROM PORTFOLIO WEBSITE",
//       TextBody: `Name: ${name}
// Email: ${email}
// Phone: ${phone}
// Subject: ${subject}
// Message: ${message}`
//     });

//     return res.status(200).json({ message: "Request sent" });

//   } catch (error) {
//     console.error("SERVER ERROR:", error);
//     return res.status(500).json({ 
//       message: "Server error", 
//       error: error.message || "Unknown error"
//     });
//   }
// };
