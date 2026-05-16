import API from "../api/api";

function StudentList({ students, fetchStudents }) {
    const deleteStudent = async (id) => {
        await API.delete(`/students/${id}`);

        fetchStudents();
    };

    return (
        <div className="card-container">
            {students.map((student) => (
                <div className="card" key={student._id}>
                    <h3>{student.name}</h3>

                    <p>{student.email}</p>

                    <p>{student.course}</p>

                    <p>Age: {student.age}</p>

                    <button onClick={() => deleteStudent(student._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default StudentList;