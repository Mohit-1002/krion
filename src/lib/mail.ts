import nodemailer from "nodemailer";

type InquiryEmailData = {
  name: string;
  companyName?: string | null;
  email: string;
  phone?: string | null;
  productName?: string | null;
  casNumber?: string | null;
  quantity?: string | null;
  specification?: string | null;
  application?: string | null;
  destinationCountry?: string | null;
  message?: string | null;
};

function getTransport() {
  const host = process.env.EMAIL_SERVER_HOST;
  const port = Number(process.env.EMAIL_SERVER_PORT || 587);
  const user = process.env.EMAIL_SERVER_USER;
  const pass = process.env.EMAIL_SERVER_PASSWORD;

  if (!host || !user || !pass) return null; // Email not configured.

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.EMAIL_SERVER_HOST &&
      process.env.EMAIL_SERVER_USER &&
      process.env.EMAIL_SERVER_PASSWORD
  );
}

const row = (label: string, value?: string | null) =>
  value ? `<tr><td style="padding:6px 12px;font-weight:600;color:#052438;">${label}</td><td style="padding:6px 12px;color:#263746;">${value}</td></tr>` : "";

/**
 * Sends the internal notification + optional customer acknowledgement.
 * Never throws to the caller — email failure must not block inquiry storage.
 */
export async function sendInquiryEmails(data: InquiryEmailData): Promise<{ sent: boolean; reason?: string }> {
  const transport = getTransport();
  if (!transport) return { sent: false, reason: "email-not-configured" };

  const from = process.env.EMAIL_FROM || "Krion International <no-reply@krioninternational.com>";
  const to = process.env.CONTACT_EMAIL || "info@krioninternational.com";

  const internalHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;">
      <div style="background:#052438;color:#fff;padding:20px 24px;border-radius:8px 8px 0 0;">
        <h2 style="margin:0;">New Requirement — Krion International</h2>
      </div>
      <table style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-top:none;">
        ${row("Name", data.name)}
        ${row("Company", data.companyName)}
        ${row("Email", data.email)}
        ${row("Phone", data.phone)}
        ${row("Product", data.productName)}
        ${row("CAS Number", data.casNumber)}
        ${row("Quantity", data.quantity)}
        ${row("Application", data.application)}
        ${row("Specification", data.specification)}
        ${row("Destination", data.destinationCountry)}
        ${row("Message", data.message)}
      </table>
      <p style="color:#64748b;font-size:12px;padding:12px;">Submitted via krioninternational.com</p>
    </div>`;

  try {
    await transport.sendMail({
      from,
      to,
      replyTo: data.email,
      subject: `New Requirement: ${data.productName || data.name}`,
      html: internalHtml,
    });

    // Acknowledgement to the customer (best effort).
    await transport.sendMail({
      from,
      to: data.email,
      subject: "Thank you for contacting Krion International",
      html: `
        <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#263746;">
          <div style="background:#052438;color:#fff;padding:20px 24px;border-radius:8px 8px 0 0;">
            <h2 style="margin:0;">Krion International</h2>
            <p style="margin:4px 0 0;color:#65D8D0;font-size:13px;letter-spacing:1px;">GUIDED BY TRUST</p>
          </div>
          <div style="padding:24px;border:1px solid #e2e8f0;border-top:none;">
            <p>Dear ${data.name},</p>
            <p>Thank you for sharing your requirement with Krion International. Our team has received your enquiry${
              data.productName ? ` regarding <strong>${data.productName}</strong>` : ""
            } and will get back to you shortly.</p>
            <p>Warm regards,<br/>Krion International<br/>C-359, SOBO Center, Gala Gymkhana Road, South Bopal, Ahmedabad - 380058, Gujarat, India<br/>info@krioninternational.com</p>
          </div>
        </div>`,
    });

    return { sent: true };
  } catch (err) {
    console.error("Email send failed:", err);
    return { sent: false, reason: "send-error" };
  }
}
