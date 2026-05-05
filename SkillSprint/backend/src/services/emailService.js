import nodemailer from "nodemailer";

const getMailerConfig = () => {
  const user = String(process.env.EMAIL_USER || "").trim();
  const pass = String(process.env.EMAIL_PASS || "").trim();
  if (!user || !pass) {
    throw new Error("EMAIL_USER or EMAIL_PASS is missing. Configure Gmail app-password credentials.");
  }
  return { user, pass };
};

export const sendPasswordResetOtpEmail = async ({ toEmail, otp }) => {
  const { user, pass } = getMailerConfig();
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: user,
    to: toEmail,
    subject: "SkillSprint Password Reset OTP",
    text: `Your SkillSprint password reset OTP is ${otp}. It expires in 5 minutes.`,
    html: `<p>Your SkillSprint password reset OTP is <strong>${otp}</strong>.</p><p>It expires in 5 minutes.</p>`,
  });
};

