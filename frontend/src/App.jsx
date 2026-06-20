import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/students");
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    await axios.post("http://localhost:5000/students", {
      name,
      email,
    });

    setName("");
    setEmail("");
    fetchStudents();
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Student Management System</h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={addStudent}>
          Add Student
        </button>

        <h2>Students</h2>

        {students.map((student, index) => (
          <div key={index}>
            {student.name} - {student.email}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;