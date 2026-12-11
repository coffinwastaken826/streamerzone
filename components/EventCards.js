export default function EventCards({ events }) {
  return (
    <div className="events">
      {events.map((event) => (
        <article key={`${event.title}-${event.meta}`} className="event-card reveal">
          <div className="event-img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={event.img} alt={event.alt} loading="lazy" />
            <span className="date-badge">
              <b>{event.day}</b>
              {event.month}
            </span>
          </div>
          <div className="event-body">
            <h3>{event.title}</h3>
            <p>{event.meta}</p>
            <span className="soon">{event.soon}</span>
          </div>
        </article>
      ))}
    </div>
  );
}
