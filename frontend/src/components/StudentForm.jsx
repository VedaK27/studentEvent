import { useState } from "react";
import API from "../api/api";

function StudentForm({ fetchStudents }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        course: "",
        age: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        await API.post("/students", formData);

        setFormData({
            name: "",
            email: "",
            course: "",
            age: "",
        });

        fetchStudents();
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
                name="course"
                placeholder="Course"
                value={formData.course}
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="age"
                placeholder="Age"
                value={formData.age}
                onChange={handleChange}
                required
            />

            <button type="submit">Add Student</button>
        </form>
    );
}

export default StudentForm;