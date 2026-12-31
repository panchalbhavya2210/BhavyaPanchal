import { json } from '@sveltejs/kit';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import nodemailer from 'nodemailer';

export const prerender = false;

config({ path: resolve(process.cwd(), '.env') });

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
	return value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&#039;');
}

function field(value: unknown): string {
	return typeof value === 'string' ? value.trim() : '';
}

export async function POST({ request }: { request: Request }) {
	let payload: Record<string, unknown>;
	try {
		const parsed: unknown = await request.json();
		if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
			return json({ error: 'Invalid request.' }, { status: 400 });
		}
		payload = parsed as Record<string, unknown>;
	} catch {
		return json({ error: 'Invalid request.' }, { status: 400 });
	}

	const name = field(payload.name);
	const email = field(payload.email);
	const message = field(payload.message);
	const website = field(payload.website);
	const inquiryType = field(payload.inquiryType) || 'General inquiry';

	// Honeypot field — pretend success so bots don't retry.
	if (website) return json({ ok: true });

	if (!name || !email || !message) {
		return json({ error: 'Please fill in your name, email and message.' }, { status: 400 });
	}

	const allowedInquiryTypes = new Set([
		'General inquiry',
		'Job opportunity',
		'Freelance',
		'Collaboration',
		'Just saying hi'
	]);
	if (!allowedInquiryTypes.has(inquiryType)) {
		return json({ error: 'Please choose a valid inquiry type.' }, { status: 400 });
	}

	if (name.length > 120 || email.length > 200 || message.length > 5000) {
		return json(
			{ error: 'Please keep your name, email and message a little shorter.' },
			{ status: 400 }
		);
	}

	if (!EMAIL_PATTERN.test(email)) {
		return json({ error: 'Please enter a valid email address.' }, { status: 400 });
	}

	// Zoho Mail SMTP. Host depends on the account's data centre
	// (smtp.zoho.in for India, smtp.zoho.com globally, smtp.zoho.eu for the EU).
	const host = process.env.ZOHO_SMTP_HOST?.trim() || 'smtp.zoho.com';
	const parsedPort = Number.parseInt(process.env.ZOHO_SMTP_PORT ?? '', 10);
	const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
	const user = process.env.ZOHO_USER?.trim();
	const pass = process.env.ZOHO_APP_PASSWORD;

	if (!user || !pass) {
		return json({ error: 'Email delivery is not configured right now.' }, { status: 503 });
	}

	const to = process.env.OWNER_EMAIL?.trim() || user;
	const safeName = name.replace(/[\r\n]+/g, ' ').trim();
	const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

	const transporter = nodemailer.createTransport({
		host,
		port,
		// 465 uses implicit TLS; 587 upgrades with STARTTLS.
		secure: port === 465,
		requireTLS: port !== 465,
		auth: { user, pass }
	});

	try {
		await transporter.sendMail({
			from: { name: 'Bhavya Panchal — Portfolio', address: user },
			to,
			replyTo: { name: safeName, address: email },
			subject: `${inquiryType} — New inquiry from ${safeName}`,
			text: [
				`Name: ${name}`,
				`Email: ${email}`,
				`Inquiry type: ${inquiryType}`,
				'',
				'Message:',
				message
			].join('\n'),
			html: `
				<div style="font-family: Inter, Arial, sans-serif; font-size: 15px; line-height: 1.6; color: #111;">
					<p><strong>Name:</strong> ${escapeHtml(name)}</p>
					<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
					<p><strong>Inquiry type:</strong> ${escapeHtml(inquiryType)}</p>
					<hr style="border: 0; border-top: 1px solid #e5e5e5; margin: 24px 0;" />
					<p style="white-space: pre-wrap;">${safeMessage}</p>
				</div>
			`
		});

		return json({ ok: true });
	} catch (error) {
		console.error('Contact form email failed:', error);
		return json(
			{
				error: 'Something went wrong sending your message. Please try again.'
			},
			{ status: 500 }
		);
	}
}
