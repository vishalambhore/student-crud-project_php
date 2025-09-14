import React, { useEffect, useState } from "react";
import axios from "axios";

const apiURL = "http://localhost:4000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    mobile: "",
    age: "",
    skill: "",
  });

  const fetchStudents = async () => {
    try {
      const res = await axios.get(apiURL);
      setStudents(res.data);
    } catch (error) {
      alert("Error fetching students");
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ id: null, name: "", mobile: "", age: "", skill: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (form.id) {
        // Update existing
        await axios.put(`${apiURL}/${form.id}`, {
          name: form.name,
          mobile: Number(form.mobile),
          age: Number(form.age),
          skill: form.skill,
        });
        alert("Student updated!");
      } else {
        // Add new
        await axios.post(apiURL, {
          name: form.name,
          mobile: Number(form.mobile),
          age: Number(form.age),
          skill: form.skill,
        });
        alert("Student added!");
      }
      resetForm();
      fetchStudents();
    } catch (error) {
      alert("Error saving student");
    }
  };

  const handleEdit = (student) => {
    setForm({
      id: student.id,
      name: student.name,
      mobile: student.mobile,
      age: student.age,
      skill: student.skill,
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this student?")) {
      try {
        await axios.delete(`${apiURL}/${id}`);
        alert("Student deleted");
        fetchStudents();
      } catch (error) {
        alert("Error deleting student");
      }
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>Students CRUD</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <input
          type="number"
          name="mobile"
          placeholder="Mobile"
          value={form.mobile}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <input
          type="number"
          name="age"
          placeholder="Age"
          value={form.age}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <input
          type="text"
          name="skill"
          placeholder="Skill"
          value={form.skill}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: 8, marginBottom: 10 }}
        />
        <button type="submit" style={{ padding: 10 }}>
          {form.id ? "Update Student" : "Add Student"}
        </button>
        {form.id && (
          <button
            type="button"
            onClick={resetForm}
            style={{ marginLeft: 10, padding: 10 }}
          >
            Cancel
          </button>
        )}
      </form>

      <table border="1" cellPadding="10" cellSpacing="0" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mobile</th>
            <th>Age</th>
            <th>Skill</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 && (
            <tr>
              <td colSpan="5" align="center">
                No students found
              </td>
            </tr>
          )}
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.mobile}</td>
              <td>{student.age}</td>
              <td>{student.skill}</td>
              <td>
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button
                  onClick={() => handleDelete(student.id)}
                  style={{ marginLeft: 10 }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
