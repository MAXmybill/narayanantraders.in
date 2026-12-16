import nodemailer from "nodemailer";
import { ValidatedEnquiryPayload } from "./validation";

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(
  data: ValidatedEnquiryPayload,
  enquiryRef: string
): string {
  const rows = data.items
    .map((item, idx) => {
      const categoryLabel =
        item.category === "fruits" ? "Fresh Fruits" : "Cattle Feeds";
      return `
        <tr style="border-bottom: 1px solid #e7e5e4;">
          <td style="padding: 12px; color: #57534e; font-size: 13px;">${idx + 1}</td>
          <td style="padding: 12px; color: #1c1917; font-size: 14px; font-weight: 600;">
            ${escapeHtml(item.name)}
          </td>
          <td style="padding: 12px; color: #57534e; font-size: 13px;">${categoryLabel}</td>
          <td style="padding: 12px; color: #14532d; font-weight: 700; font-size: 14px; text-align: right;">
            ${item.quantity} ${escapeHtml(item.unit)}
          </td>
        </tr>
      `;
    })
    .join("");

  const notesHtml = data.notes
    ? `<p style="margin: 10px 0 0; padding-top: 10px; border-top: 1px dashed #d6d3d1;"><strong>Additional Notes:</strong> ${escapeHtml(data.notes)}</p>`
    : "";

  const cleanPhoneHref = data.phone.replace(/[^\d+]/g, "");

  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1c1917; border: 1px solid #e7e5e4; border-radius: 14px; overflow: hidden; background-color: #ffffff;">
      <div style="background-color: #0d3b26; color: #ffffff; padding: 24px;">
        <p style="margin: 0 0 6px; font-size: 11px; letter-spacing: 1px; text-transform: uppercase; color: #fcd34d; font-weight: 700;">
          Enquiry Ref: ${escapeHtml(enquiryRef)}
        </p>
        <h2 style="margin: 0; font-size: 22px;">Narayanan Traders - New Bulk Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #d1fae5;">Wholesale Fresh Fruits &amp; Cattle Feeds - Karaikudi</p>
      </div>

      <div style="padding: 20px 24px; background-color: #fafaf9; border-bottom: 1px solid #e7e5e4;">
        <h3 style="margin: 0 0 10px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; color: #14532d;">Customer Details</h3>
        <p style="margin: 5px 0; font-size: 14px;"><strong>Name / Shop:</strong> ${escapeHtml(data.customerName)}</p>
        <p style="margin: 5px 0; font-size: 14px;"><strong>Mobile / WhatsApp:</strong> <a href="tel:${escapeHtml(cleanPhoneHref)}" style="color: #14532d; font-weight: 700; text-decoration: none;">${escapeHtml(data.phone)}</a></p>
        <p style="margin: 5px 0; font-size: 14px;"><strong>City / Location:</strong> ${escapeHtml(data.location)}</p>
        ${notesHtml}
      </div>

      <div style="padding: 20px 24px;">
        <h3 style="margin: 0 0 12px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px; color: #14532d;">Requested Products (${data.items.length})</h3>
        <table style="width: 100%; border-collapse: collapse;">
          <thead>
            <tr style="background-color: #f5f5f4; text-align: left;">
              <th style="padding: 10px 12px; font-size: 12px; color: #57534e;">#</th>
              <th style="padding: 10px 12px; font-size: 12px; color: #57534e;">Product</th>
              <th style="padding: 10px 12px; font-size: 12px; color: #57534e;">Category</th>
              <th style="padding: 10px 12px; font-size: 12px; color: #57534e; text-align: right;">Quantity</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>

      <div style="padding: 14px 24px; background-color: #fafaf9; border-top: 1px solid #e7e5e4; font-size: 12px; color: #78716c;">
        Sent via Narayanan Traders Wholesale Catalog Website (Karaikudi).
      </div>
    </div>
  `;
}

function buildEmailText(
  data: ValidatedEnquiryPayload,
  enquiryRef: string
): string {
  const lines = [
    `Narayanan Traders - New Bulk Order Enquiry (${enquiryRef})`,
    "-------------------------------------------",
    `Customer / Shop: ${data.customerName}`,
    `Mobile / WhatsApp: ${data.phone}`,
    `City / Location: ${data.location}`,
  ];

  if (data.notes) {
    lines.push(`Notes: ${data.notes}`);
  }

  lines.push("", `Requested Products (${data.items.length}):`);
  data.items.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${item.name} - ${item.quantity} ${item.unit}`);
  });

  return lines.join("\n");
}

export async function sendEnquiryEmail(
  data: ValidatedEnquiryPayload,
  enquiryRef: string
): Promise<void> {
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = (process.env.SMTP_SECURE ?? "true") === "true";
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.ENQUIRY_TO_EMAIL || smtpUser;

  if (!smtpUser || !smtpPass || !toEmail) {
    throw new Error(
      "Email service is not configured yet. Please set SMTP_USER, SMTP_PASS, and ENQUIRY_TO_EMAIL in .env.local."
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  await transporter.sendMail({
    from: `"Narayanan Traders Website" <${smtpUser}>`,
    to: toEmail,
    subject: `[${enquiryRef}] Bulk Enquiry from ${data.customerName} (${data.items.length} items)`,
    text: buildEmailText(data, enquiryRef),
    html: buildEmailHtml(data, enquiryRef),
  });
}
