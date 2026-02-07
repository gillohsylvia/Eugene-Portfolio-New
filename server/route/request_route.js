// require('dotenv').config(); // Load environment variables from a .env file

// const express = require('express');
// const router = express.Router();
// const { check, validationResult } = require('express-validator');
// const cors = require('cors');
// const postmark = require('postmark');

// const postmarkClient = new postmark.ServerClient(process.env.POSTMARK_API_KEY);

// const Request = require('../model/request');

// router.use(cors()); // Enable CORS for all routes in this router

// router.post(
//   '/request',
//   [
//     check('name').notEmpty().trim().escape(),
//     check('email').isEmail().normalizeEmail(),
//     check('phone').notEmpty().trim().escape(),
//     check('subject').notEmpty().trim().escape(),
//     check('message').notEmpty().trim().escape()
//   ],
//   async (req, res) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ errors: errors.array() });
//     }

//     try {
//       const { name, email, phone, subject, message } = req.body;

//       // Assuming Request is a mongoose model
//       const request = new Request({
//         name,
//         email,
//         phone,
//         subject,
//         message
//       });

//     //   await request.save(); // Save the request to the database

//       const sendEmail = await postmarkClient.sendEmail({
//         From: 'info@acuitus-duo.co.ke',
//         To: 'nyasudieugene@gmail.com',
//         // To: 'gillohsylvia48@gmail.com',
//         Subject: 'MESSAGE FROM PORTFOLIO WEBSITE',
//         TextBody: `Name: ${name}
//         \nEmail: ${email}
//         \nPhone: ${phone}
//         \nSubject: ${subject}
//         \nMessage: ${message}`
//       });

//       console.log('Email sent', sendEmail);
//       res.status(200).json({ message: 'Request sent' });
//     } catch (error) {
//       console.error('Error sending email', error.message);
//       res.status(500).json({ message: 'Request not sent' });
//     }
//   }
// );

// module.exports = router;
