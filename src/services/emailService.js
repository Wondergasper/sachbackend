const nodemailer = require('nodemailer');

// Create transporter (you'll need to configure this with your email service)
const createTransporter = () => {
  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });
};

const sendWelcomeMessage = async (user) => {
  try {
    const transporter = createTransporter();
    
    const userTypeMessages = {
      athlete: "Welcome to our platform! We're excited to have you join our community of athletes. You'll be among the first to know when we launch.",
      coach: "Welcome coach! We're thrilled to have you join our platform. We'll notify you as soon as we're ready to support your coaching needs.",
      scout: "Welcome scout! We're excited to have you join our platform. You'll be among the first to access our scouting tools when we launch."
    };

    const message = userTypeMessages[user.userType] || userTypeMessages.athlete;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: 'Welcome to Our Waitlist! 🎉',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome ${user.name}!</h2>
          <p style="color: #666; line-height: 1.6;">
            ${message}
          </p>
          <p style="color: #666; line-height: 1.6;">
            We'll keep you updated on our progress and notify you as soon as we're ready to launch.
          </p>
          <p style="color: #666; line-height: 1.6;">
            Best regards,<br>
            The Team
          </p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
};

module.exports = {
  sendWelcomeMessage
}; 