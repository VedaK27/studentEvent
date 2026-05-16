function EventList({ events }) {
    return (
        <div className="card-container">
            {events.map((event) => (
                <div className="card" key={event._id}>
                    <h3>{event.name}</h3>

                    <p>{event.email}</p>

                    <p>{event.eventName}</p>

                    <p>{event.college}</p>
                </div>
            ))}
        </div>
    );
}

export default EventList;