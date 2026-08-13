// Add The Environment.
const nodemailer = require("nodemailer");
const logger = require("./logger");
const config = require("./config")
// Add The Transporter.
const transporter = nodemailer.createTransport( {
    host:config.smtp.host,
    port:config.smtp.port,
    secure:config.smtp.secure,
    auth: {
        user:config.smtp.user,
        pass:config.smtp.pass
    }
})
// Verify Is The SMTP Valid And Connected Or Not.
transporter.verify((error) => {
  if (error) {
    logger.error(error);
  } else {
    logger.info("SMTP Server Connected");
  }
});

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    await transporter.sendMail({
      from: config.smtp.from,
      to,
      subject,
      text,
      html,
    });

    logger.info(`Email sent to ${to}`);
  } catch (error) {
    logger.error(error);
    throw error;
  }
};
module.exports =  {
    sendEmail,
}