import { wedding } from './data.js';

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

const calendarText = (value) => value.replace(/[\\;,]/g, '\\$&').replace(/\r\n|\r|\n/g, '\\n');

// Downloads a calendar file so guests can add the Muhurtham to their phone.
export function downloadIcs() {
  // Fold the address at component boundaries. Calendar readers strip the
  // first space of each continuation, leaving the space after the comma.
  const location = [wedding.venue.name, ...wedding.venue.lines].map(calendarText).join('\\,\r\n  ');
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(wedding.start)}-${wedding.first}-${wedding.second}@wedding`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(wedding.start)}`,
    `DTEND:${stamp(wedding.end)}`,
    `SUMMARY:${calendarText(wedding.first)} & ${calendarText(wedding.second)} wedding`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.first}-${wedding.second}-wedding.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
