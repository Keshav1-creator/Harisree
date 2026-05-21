import "./Events.css";

function Events() {

  return (

    <div className="events-page">

      <section className="events-hero">

        <h1>Upcoming Events</h1>

        <p>
          Participate in concerts, workshops, and music festivals.
        </p>

      </section>

      <section className="events-container">

        <div className="event-card">

          <h2>Annual Music Concert</h2>

          <p>Date: July 25, 2026</p>

          <span>
            Live performances by academy students and faculty.
          </span>

        </div>

        <div className="event-card">

          <h2>Keyboard Workshop</h2>

          <p>Date: August 10, 2026</p>

          <span>
            Interactive piano and keyboard learning session.
          </span>

        </div>

        <div className="event-card">

          <h2>Guitar Masterclass</h2>

          <p>Date: September 5, 2026</p>

          <span>
            Advanced guitar techniques and stage performance training.
          </span>

        </div>

      </section>

    </div>

  );
}

export default Events;