import { useState } from "react";
import API from "../api/api";

function EventForm({ fetchEvents }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        eventName: "",
        college: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await API.post("/events", formData);

        setFormData({
            name: "",
            email: "",
            eventName: "",
            college: "",
        });

        fetchEvents();
    };

    return (
        <form className="form" onSubmit={handleSubmit}>
            <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="eventName"
                placeholder="Event Name"
                value={formData.eventName}
                onChange={handleChange}
                required
            />

            <input
                type="text"
                name="college"
                placeholder="College"
                value={formData.college}
                onChange={handleChange}
                required
            />

            <button type="submit">Register</button>
        </form>
    );
}

export default EventForm;