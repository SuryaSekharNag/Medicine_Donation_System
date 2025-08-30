// In real deployments use nodemailer / provider.
// For now we just log to the console.
export const sendEmail = async ({ to, subject, text }) => {
  console.log("📧 [Email stub] To:", to, "Subject:", subject, "Text:", text);
};
