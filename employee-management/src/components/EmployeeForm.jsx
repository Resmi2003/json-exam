import axios from 'axios'
import React, { useEffect, useState } from 'react'


 function EmployeeForm({ fetchEmployees, editData, setEditData }) {

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    position: "",
    salary: ""
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.department || !form.position || !form.salary) {
      alert("please fill all fields");
      return;
    }

       if (!form.email.includes("@")) {
      alert("Email must be valid");
      return;
    }

    if (isNaN(form.salary)) {
    alert("Salary must be a number");
    return;
   }

    if (form.id) {
      await axios.put(`http://localhost:3000/employees/${form.id}`, form);
      setEditData(null);
    } else {
      await axios.post("http://localhost:3000/employees", form);
    }

    setForm({
      name: "",
      email: "",
      department: "",
      position: "",
      salary: ""
    });

    fetchEmployees();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">

      <input className="border p-2 m-1" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input className="border p-2 m-1" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input className="border p-2 m-1" name="department" placeholder="Department" value={form.department} onChange={handleChange} />
      <input className="border p-2 m-1" name="position" placeholder="Position" value={form.position} onChange={handleChange} />
      <input className="border p-2 m-1" name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} />

      <br />

      <button className="bg-blue-500 text-white px-3 py-1 m-1">
        {form.id ? "Update" : "Add"}
      </button>

    </form>
  )
}

export default EmployeeForm

