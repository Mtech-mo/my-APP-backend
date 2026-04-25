const nodemailer = require('nodemailer')

const sendEmail = async ({ name, email, phone, service, message }) => {

  // Create transporter using Gmail
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

  // ✅ Email YOU receive when client sends message
  const mailToOwner = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO,
    subject: `🏗️ New Enquiry from ${name} — Upsilon Engineering`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #1a2b5e, #2563eb); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: #f59e0b; margin: 0; font-size: 1.8rem;">BuildRight Engineering</h1>
          <p style="color: #bfd3f5; margin: 8px 0 0;">New Client Enquiry Received</p>
        </div>

        <!-- Body -->
        <div style="background: #f8fafc; padding: 30px; border: 1px solid #e5e7eb;">
          <h2 style="color: #1a2b5e; margin-top: 0;">Client Details</h2>
          
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #e5e7eb;">
              <td style="padding: 12px; font-weight: bold; color: #374151; width: 140px;">👤 Full Name</td>
              <td style="padding: 12px; color: #1f2937;">${name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #e5e7eb; background: #fff;">
              <td style="padding: 12px; font-weight: bold; color: #374151;">📧 Email</td>
              <td style="padding: 12px; color: #1f2937;">
                <a href="mailto:${email}" style="color: #2563eb;">${email}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #e5e7eb;">
              <td style="padding: 12px; font-weight: bold; color: #374151;">📞 Phone</td>
              <td style="padding: 12px; color: #1f2937;">
                <a href="tel:${phone}" style="color: #2563eb;">${phone || 'Not provided'}</a>
              </td>
            </tr>
            <tr style="border-bottom: 1px solid #e5e7eb; background: #fff;">
              <td style="padding: 12px; font-weight: bold; color: #374151;">⚙️ Service</td>
              <td style="padding: 12px; color: #1f2937;">${service}</td>
            </tr>
            <tr>
              <td style="padding: 12px; font-weight: bold; color: #374151; vertical-align: top;">💬 Message</td>
              <td style="padding: 12px; color: #1f2937; line-height: 1.7;">${message}</td>
            </tr>
          </table>

          <!-- Reply Button -->
          <div style="text-align: center; margin-top: 25px;">
            <a href="mailto:${email}" 
               style="background: #f59e0b; color: #1a2b5e; padding: 14px 30px; border-radius: 8px; 
                      text-decoration: none; font-weight: bold; font-size: 1rem;">
              Reply to ${name} →
            </a>
          </div>
        </div>

        <!-- Footer -->
        <div style="background: #0f1b3d; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #bbb; margin: 0; font-size: 0.85rem;">
            Upsilon Engineering — Nairobi, Kenya | otienomeshack099@gmail.com
          </p>
        </div>
      </div>
    `,
  }

  // ✅ Auto-reply email client receives
  const mailToClient = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: `✅ Thank You ${name} — We Received Your Enquiry`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #1a2b5e, #2563eb); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: #f59e0b; margin: 0;">BuildRight Engineering</h1>
          <p style="color: #bfd3f5; margin: 8px 0 0;">Thank You For Contacting Us</p>
        </div>

        <!-- Body -->
        <div style="background: #f8fafc; padding: 30px; border: 1px solid #e5e7eb;">
          <h2 style="color: #1a2b5e;">Hello ${name},</h2>
          <p style="color: #374151; line-height: 1.8;">
            Thank you for reaching out to <strong>BuildRight Engineering</strong>. 
            We have received your enquiry regarding <strong>${service}</strong> 
            and our team will get back to you within <strong>24 hours</strong>.
          </p>

          <!-- Summary Box -->
          <div style="background: #fff; border-left: 4px solid #f59e0b; padding: 20px; margin: 20px 0; border-radius: 0 8px 8px 0;">
            <h3 style="color: #1a2b5e; margin-top: 0;">Your Enquiry Summary</h3>
            <p style="margin: 6px 0; color: #374151;"><strong>Service:</strong> ${service}</p>
            <p style="margin: 6px 0; color: #374151;"><strong>Message:</strong> ${message}</p>
          </div>

          <p style="color: #374151; line-height: 1.8;">
            If you need urgent assistance, please call or WhatsApp us directly:
          </p>
          <p style="font-size: 1.2rem; font-weight: bold; color: #1a2b5e;">📞 +254 700 000 000</p>
        </div>

        <!-- Footer -->
        <div style="background: #0f1b3d; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
          <p style="color: #bbb; margin: 0; font-size: 0.85rem;">
            © ${new Date().getFullYear()} BuildRight Engineering — Nairobi, Kenya
          </p>
        </div>
      </div>
    `,
  }

  // Send both emails
  await transporter.sendMail(mailToOwner)
  await transporter.sendMail(mailToClient)
}

module.exports = sendEmail