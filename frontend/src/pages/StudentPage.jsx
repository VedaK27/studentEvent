import { useEffect, useState } from "react";

import API from "../api/api";

import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

function StudentsPage() {
    const [students, setStudents] = useState([]);

    const fetchStudents = async () => {
        const res = await API.get("/students");

        setStudents(res.data);
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div className="page">
            <h1>Students</h1>

            <StudentForm fetchStudents={fetchStudents} />

            <StudentList
                students={students}
                fetchStudents={fetchStudents}
            />
        </div>
    );
}

export default StudentsPage;