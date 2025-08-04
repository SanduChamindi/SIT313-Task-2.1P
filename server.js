require("dotenv").config();
const express = require("express");
const sgMail = require("@sendgrid/mail");
const app = express();
const port = process.env.PORT || 3000;

// Set SendGrid API key
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Route to handle subscription
app.post("/subscribe", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).send("Email is required");
  }

  try {
    // Define the message object
    const msg = {
      to: email,
      from: process.env.FROM_EMAIL,
      subject: "Welcome to DEV@Deakin!",
      text: "Thank you for subscribing to our daily insider.",
      html: "<strong>Thank you for subscribing to our daily insider!</strong>",
    };

    // Send email
    await sgMail.send(msg);
    console.log("Email sent to:", email);
    res.send("Subscription successful! Check your email for welcome message.");
  } catch (error) {
    console.error("SendGrid Error Details:", {
      statusCode: error.code,
      message: error.message,
      responseBody: error.response?.body?.errors || "No additional details",
    });
    res.status(500).send("Error sending welcome email");
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
