import { calendarEvents, type CalendarEvent } from "../data/calendar";
import { profile } from "../data/profile";
import {
  formatEventDate,
  formatEventTimeRange,
  formatMonthDay,
  isUpcoming,
} from "../lib/datetime";
import { downloadIcs } from "../lib/ics";

function EventCard({ event }: { event: CalendarEvent }) {
  const stamp = formatMonthDay(event.start);
  return (
    <article className="event-card">
      <div className="event-date" aria-hidden="true">
        <span>{stamp.month}</span>
        <strong>{stamp.day}</strong>
      </div>
      <div>
        <h3>{event.title}</h3>
        <p>{formatEventDate(event.start)}</p>
        <p>{formatEventTimeRange(event.start, event.end)}</p>
        {event.location ? <p>{event.location}</p> : null}
        {event.description ? <p className="event-description">{event.description}</p> : null}
        <div className="event-actions">
          <button type="button" className="button button-secondary" onClick={() => downloadIcs(event)}>
            Download .ics
          </button>
          {event.infoUrl ? (
            <a className="button button-secondary" href={event.infoUrl} target="_blank" rel="noreferrer">
              Public info
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function CalendarPage() {
  const upcoming = calendarEvents
    .filter((event) => isUpcoming(event.end))
    .sort((a, b) => a.start.localeCompare(b.start));
  const past = calendarEvents
    .filter((event) => !isUpcoming(event.end))
    .sort((a, b) => b.start.localeCompare(a.start));

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Public meetings</p>
          <h1>Calendar</h1>
          <p>{profile.calendarIntro}</p>
        </div>

        <h2>Upcoming events</h2>
        {upcoming.length > 0 ? (
          <div className="event-list">
            {upcoming.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <p className="empty-state">No upcoming events are posted right now.</p>
        )}

        <h2 className="archive-heading">Past events</h2>
        <div className="event-list">
          {past.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
