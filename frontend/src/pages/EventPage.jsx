import { useEffect, useState } from "react";

import API from "../api/api";

import EventForm from "../components/EventForm";
import EventList from "../components/EventList";

function EventsPage() {
    const [events, setEvents] = useState([]);

    const fetchEvents = async () => {
        const res = await API.get("/events");

        setEvents(res.data);
    };

    useEffect(() => {
        fetchEvents();
    }, []);

    return (
        <div className="page">
            <h1>Event Registrations</h1>

            <EventForm fetchEvents={fetchEvents} />

            <EventList events={events} />
        </div>
    );
}

export default EventsPage;