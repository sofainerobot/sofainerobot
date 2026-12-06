import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { escapeHtml } from '@/lib/api-track';

/* ------------------------------------------------------------------ */
/* Input validation                                                   */
/* ------------------------------------------------------------------ */
const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address').max(200),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000),
});

/* ------------------------------------------------------------------ */
/* POST — forward contact form submission to Telegram                 */
/* ------------------------------------------------------------------ */
export async function POST(request: NextRequest) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return NextResponse.json(
      { error: 'Server configuration incomplete.' },
      { status: 500 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Validation failed',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, message } = parsed.data;

  const text = `<b>📬 NEW CONTACT MESSAGE</b>
━━━━━━━━━━━━━━━━
👤 <b>Name:</b> <code>${escapeHtml(name)}</code>
📧 <b>Email:</b> <code>${escapeHtml(email)}</code>
━━━━━━━━━━━━━━━━
💬 <b>Message:</b>
<pre>${escapeHtml(message)}</pre>
━━━━━━━━━━━━━━━━
⏰ <b>Time:</b> <code>${new Date().toISOString()}</code>`;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok || !data.ok) {
      console.error('Telegram API error:', data);
      return NextResponse.json(
        { error: 'Failed to deliver message via Telegram.' },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Telegram fetch failed:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 502 },
    );
  }
}
