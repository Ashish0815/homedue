// HomeDue calendar file: returns a one-event .ics so iPhone / Mac open their own Calendar app
// ("Add to Calendar"), and Android / desktop can open it with whatever calendar app is installed.
// Stateless: nothing is stored. Only builds a file from the three query values below.
//   t = title (text), d = date YYYYMMDD (all-day event), x = details (text)

const clean = (s, max) => String(s || '')
  .replace(/[\r\n]+/g, ' ')
  .slice(0, max)
  .replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,');

function nextDay(ymd) {
  const dt = new Date(Date.UTC(+ymd.slice(0, 4), +ymd.slice(4, 6) - 1, +ymd.slice(6, 8) + 1));
  return dt.toISOString().slice(0, 10).replace(/-/g, '');
}

export default function handler(req, res) {
  const q = req.query || {};
  const d = String(q.d || '');
  if (!/^20\d{6}$/.test(d)) { res.status(400).send('Bad date'); return; }
  const title = clean(q.t || 'HomeDue reminder', 120);
  const details = clean(q.x || '', 400);
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const uid = `${d}-${Math.random().toString(36).slice(2)}@homedue.vercel.app`;

  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//HomeDue//Reminder//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`, `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${nextDay(d)}`,
    `SUMMARY:${title}`, `DESCRIPTION:${details}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${title}`, 'TRIGGER;RELATED=START:PT9H', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');

  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', 'inline; filename="homedue-reminder.ics"');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(ics);
}
