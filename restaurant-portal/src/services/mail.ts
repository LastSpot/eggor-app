'use server';

import { createClient } from '@/lib/supabase/server';
import { Rate } from '@/types/rates';
import nodemailer from 'nodemailer';

const host = process.env.MAIL_HOSTNAME;
const portString = process.env.MAIL_PORT;
const user = process.env.MAIL_USER;
const pass = process.env.MAIL_PASSWORD;

if (!host || !user || !pass) {
	throw new Error('MAIL_HOSTNAME, MAIL_USER, and MAIL_PASSWORD must be set');
}

const port = portString ? Number(portString) : 465;
const secure = port === 465;

const transporter = nodemailer.createTransport({
	host: host,
	port: port,
	secure: secure,
	auth: {
		user: user,
		pass: pass,
	},
});

const getDefaultTimeZone = (): string => {
	return process.env.MAIL_TIMEZONE || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
};

const formatTimestamp = (
	date: Date = new Date(),
	opts?: { timeZone?: string; hour12?: boolean },
): string => {
	const timeZone = opts?.timeZone ?? getDefaultTimeZone();
	const hour12 = opts?.hour12 ?? true; // set to false for 24-hour format
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'long',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		second: '2-digit',
		hour12,
		timeZone,
		timeZoneName: 'short',
	}).format(date);
};

const restaurantNotificationTemplate = (name: string, rates: Rate[]) => {
	const rows = rates
		.map(
			(r) => `
      <tr>
        <td style="padding:12px 16px; border-bottom:1px solid #f0f0f0; text-align:left;">${r.weekday}</td>
        <td style="padding:12px 16px; border-bottom:1px solid #f0f0f0; text-align:center;">${r.total}%</td>
      </tr>
    `,
		)
		.join('');

	return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Rate Change Notification</title>
    </head>
    <body style="margin:0; padding:0; background-color:#ff2056; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr>
          <td align="center" style="padding: 40px 10px;">
            <table role="presentation" width="100%" style="max-width:600px; background-color:#ffffff; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.05); overflow:hidden; padding:40px; margin:0 auto;">
              
              <!-- Title -->
              <tr>
                <td align="center" style="padding-bottom: 24px;">
                  <h2 style="margin:0; font-size:24px; color:#ff2056; font-weight:600;">Rate Change Notification</h2>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="color:#3a3a3a; font-size:16px; line-height:1.6;">
                  <p style="margin-top:0; margin-bottom:24px; text-align:center;">
                    Here are the updated rates for next month for ${name}:
                  </p>

                  <!-- Rates Table -->
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; border:1px solid #e5e5e5; border-radius:8px; overflow:hidden;">
                    <thead>
                      <tr style="background-color:#ff2056; color:#ffffff; text-align:center;">
                        <th style="padding:12px 16px; font-weight:600; text-align:left;">Weekday</th>
                        <th style="padding:12px 16px; font-weight:600;">Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows}
                    </tbody>
                  </table>

                  <p style="margin-top:24px; text-align:center; font-size:14px; color:#555;">
                    These rates are effective immediately for next month. If you have questions, please contact support.
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding-top: 30px; border-top: 1px solid #f0cdda; text-align:center; font-size:13px; color:#777777;">
                  <p style="margin-top:16px;">© 2025 Eggor. All rights reserved.</p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
};

const copyNotificationTemplate = (name: string, rates: Rate[]) => {
	const currentTime = formatTimestamp();

	const rows = rates
		.map(
			(r) => `
      <tr>
        <td style="padding:12px 16px; border-bottom:1px solid #f0f0f0; text-align:left;">${r.weekday}</td>
        <td style="padding:12px 16px; border-bottom:1px solid #f0f0f0; text-align:center;">${r.total}%</td>
      </tr>
    `,
		)
		.join('');

	return `
  <!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>Rate Change Notification - ${name}</title>
    </head>
    <body style="margin:0; padding:0; background-color:#ff2056; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr>
          <td align="center" style="padding: 40px 10px;">
            <table role="presentation" width="100%" style="max-width:600px; background-color:#ffffff; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,0.05); overflow:hidden; padding:40px; margin:0 auto;">
              
              <!-- Title -->
              <tr>
                <td align="center" style="padding-bottom: 24px;">
                  <h2 style="margin:0; font-size:24px; color:#ff2056; font-weight:600;">Rate Change Notification - ${name}</h2>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="color:#3a3a3a; font-size:16px; line-height:1.6;">
                  <p style="margin-top:0; margin-bottom:24px; text-align:center;">
                    ${name} has just updated their rates at ${currentTime}. Here are the updated rates for next month for ${name}:
                  </p>

                  <!-- Rates Table -->
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse; border:1px solid #e5e5e5; border-radius:8px; overflow:hidden;">
                    <thead>
                      <tr style="background-color:#ff2056; color:#ffffff; text-align:center;">
                        <th style="padding:12px 16px; font-weight:600; text-align:left;">Weekday</th>
                        <th style="padding:12px 16px; font-weight:600;">Rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${rows}
                    </tbody>
                  </table>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding-top: 30px; border-top: 1px solid #f0cdda; text-align:center; font-size:13px; color:#777777;">
                  <p style="margin-top:16px;">© 2025 Eggor. All rights reserved.</p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>
  `;
};

const sendCopy = async (name: string, rates: Rate[]) => {
	try {
		await transporter.sendMail({
			from: `"Eggor Restaurant Portal" <${user}>`,
			to: `${user}`,
			subject: 'Rate Change Notification - ' + name,
			html: copyNotificationTemplate(name, rates),
		});
	} catch {
		throw new Error('Error sending rate change notification');
	}
};

export const sendRateChangeNotification = async (email: string, rates: Rate[]) => {
	const supabase = await createClient();
	const { data, error } = await supabase.from('profiles').select('name').maybeSingle();
	if (error) {
		throw new Error('Error getting contact');
	}
	const name = data?.name ?? 'your location';
	try {
		await transporter.sendMail({
			from: `"Eggor Restaurant Portal" <${user}>`,
			to: email,
			subject: 'Rate Change Notification',
			html: restaurantNotificationTemplate(name, rates),
		});
	} catch {
		throw new Error('Error sending rate change notification');
	}
	await sendCopy(name, rates);
};
