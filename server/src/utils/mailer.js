import nodemailer from 'nodemailer';

export const studioEmail = 'ctbedesignstudio@gmail.com';

export async function sendContactNotificationEmail({ name, email, subject, message, contactId }) {
  const { SMTP_USER: user, SMTP_PASS: pass, SMTP_HOST: host = 'smtp.gmail.com' } = process.env;
  const port = Number(process.env.SMTP_PORT || 465);
  if (!user || !pass) {
    console.error('[Contact] SMTP credentials missing');
    return { success: false };
  }

  const transport = nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: true,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 20000,
  });

  const info = await transport.sendMail({
    from: { name: 'Biomedical Design Studio', address: user },
    to: studioEmail,
    replyTo: { address: email, name },
    subject: `[Studio inquiry] ${subject}`,
    text: `From: ${name} <${email}>\nInquiry: ${contactId}\n\n${message}`,
  });
  return { success: info.accepted.includes(studioEmail) };
}
