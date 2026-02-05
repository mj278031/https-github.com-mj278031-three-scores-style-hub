import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

// Create reusable transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER || "MJ278031@students.cavendish.ac.ug",
    pass: process.env.SMTP_PASS,
  },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
  const smtpUser = process.env.SMTP_USER || "MJ278031@students.cavendish.ac.ug";
  
  // Skip email sending if SMTP password is not configured (development mode)
  if (!process.env.SMTP_PASS) {
    console.log("📧 Email not sent (SMTP password not configured):", options);
    return;
  }

  try {
    const mailOptions = {
      from: `"Tiny Step Big Dream Foundation" <${smtpUser}>`,
      to: options.to,
      subject: options.subject,
      text: options.text || options.html.replace(/<[^>]*>/g, ""),
      html: options.html,
    };

    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent to ${options.to}`);
  } catch (error) {
    console.error("❌ Error sending email:", error);
    throw error;
  }
}

export async function sendDonationConfirmation(
  donorEmail: string,
  donorName: string,
  amount: number,
  receiptUrl?: string
): Promise<void> {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
        .amount { font-size: 24px; font-weight: bold; color: #4F46E5; }
        .button { display: inline-block; padding: 12px 24px; background: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Thank You for Your Donation!</h1>
        </div>
        <div class="content">
          <p>Dear ${donorName},</p>
          <p>We are incredibly grateful for your generous donation of <span class="amount">$${amount.toFixed(2)}</span> to Tiny Step Big Dream Foundation.</p>
          <p>Your contribution helps us continue our mission to educate children in rural areas and empower communities through sustainable development.</p>
          ${receiptUrl ? `<p><a href="${receiptUrl}" class="button">Download Receipt</a></p>` : ""}
          <p>With heartfelt thanks,<br>The Tiny Step Big Dream Foundation Team</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: donorEmail,
    subject: "Thank You for Your Donation - Tiny Step Big Dream Foundation",
    html,
  });
}

export async function sendContactNotification(
  adminEmail: string,
  name: string,
  email: string,
  subject: string,
  message: string
): Promise<void> {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; }
        .content { padding: 20px; background: #f9f9f9; }
        .message-box { background: white; padding: 15px; border-left: 4px solid #4F46E5; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Contact Form Submission</h1>
        </div>
        <div class="content">
          <p><strong>From:</strong> ${name} (${email})</p>
          <p><strong>Subject:</strong> ${subject || "No subject"}</p>
          <div class="message-box">
            <p>${message.replace(/\n/g, "<br>")}</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  if (adminEmail) {
    await sendEmail({
      to: adminEmail,
      subject: `New Contact Form: ${subject || "No subject"}`,
      html,
    });
  }
}

export async function sendNewsletterWelcome(email: string, name?: string): Promise<void> {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #4F46E5; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background: #f9f9f9; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Welcome to Our Newsletter!</h1>
        </div>
        <div class="content">
          <p>Dear ${name || "Friend"},</p>
          <p>Thank you for subscribing to the Tiny Step Big Dream Foundation newsletter!</p>
          <p>You'll now receive updates about our projects, impact stories, and ways to get involved.</p>
          <p>Together, we're making a difference in the lives of children and communities.</p>
          <p>With gratitude,<br>The Tiny Step Big Dream Foundation Team</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: email,
    subject: "Welcome to Tiny Step Big Dream Foundation Newsletter",
    html,
  });
}
