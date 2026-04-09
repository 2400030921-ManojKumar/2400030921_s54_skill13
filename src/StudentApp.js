import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentApp() {

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  // Fetch students
  const fetchData = () => {
    axios.get("http://localhost:8080/students")
      .then(res => setStudents(res.data))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Add student
  const addStudent = () => {
    axios.post("http://localhost:8080/students", form)
      .then(() => {
        fetchData();
        setForm({ name: "", email: "", course: "" });
      });
  };

  // Delete student
  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => fetchData());
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student Management System</h1>

      <input placeholder="Name"
        value={form.name}
        onChange={e => setForm({...form, name:e.target.value})}
      />

      <input placeholder="Email"
        value={form.email}
        onChange={e => setForm({...form, email:e.target.value})}
      />

      <input placeholder="Course"
        value={form.course}
        onChange={e => setForm({...form, course:e.target.value})}
      />

      <br /><br />

      <button onClick={addStudent}>Add Student</button>

      <h3>Student List</h3>

      <ul style={{ listStyle: "none" }}>
        {students.map(s => (
          <li key={s.id}>
            {s.name} - {s.course}
            <button onClick={() => deleteStudent(s.id)}> Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentApp;