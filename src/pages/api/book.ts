import type { APIRoute } from 'astro';

// This route runs on the server (the Node server), not at build time.
export const prerender = false;

const esc = (v: unknown) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Bad request' }, 400);
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (data.company) return json({ ok: true });

  if (!data.name || !data.phone) return json({ ok: false, error: 'Name and mobile are required' }, 400);

  const isBooking = data.type === 'booking';
  const subject = isBooking
    ? `New booking: ${data.name} · ${data.suburb} · ${data.dateLabel}`
    : `Quote request: ${data.name} · ${data.suburb}`;

  const rows: [string, unknown][] = isBooking
    ? [
        ['Name', data.name],
        ['Mobile', data.phone],
        ['Email', data.email],
        ['Address', `${data.address ?? ''}, ${data.suburb ?? ''}`],
        ['Block', data.size],
        ['Frequency', data.frequency],
        ['Extras', Array.isArray(data.extras) && data.extras.length ? data.extras.join(', ') : 'None'],
        ['First visit', data.dateLabel],
        ['Access', data.access],
        ['Payment', data.payment],
        ['Text reminders', data.textReminders ? 'Yes' : 'No'],
        ['Notes', data.notes],
      ]
    : [
        ['Name', data.name],
        ['Mobile', data.phone],
        ['Suburb', data.suburb],
      ];

  const html = `
    <h2 style="font-family:sans-serif">${esc(subject)}</h2>
    <table style="font-family:sans-serif;border-collapse:collapse">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 16px 6px 0;color:#666">${esc(k)}</td><td style="padding:6px 0"><b>${esc(v) || '–'}</b></td></tr>`,
        )
        .join('')}
    </table>`;

  const apiKey = import.meta.env.RESEND_API_KEY;
  const to = import.meta.env.BOOKINGS_TO_EMAIL;
  const from = import.meta.env.BOOKINGS_FROM_EMAIL ?? 'James Lawn & Garden <onboarding@resend.dev>';

  // No key yet (local dev): log it so you can see the form works.
  if (!apiKey || !to) {
    console.log('[book] RESEND_API_KEY / BOOKINGS_TO_EMAIL not set. Submission:', data);
    return json({ ok: true, dev: true });
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: typeof data.email === 'string' && data.email ? data.email : undefined,
      subject,
      html,
    }),
  });

  if (!res.ok) {
    console.error('[book] Resend error', res.status, await res.text());
    return json({ ok: false, error: 'Could not send' }, 502);
  }
  return json({ ok: true });
};
