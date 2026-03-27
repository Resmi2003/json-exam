import React from "react";
import axios from "axios";

function EmployeeList({ employees, fetchEmployees, setEditData }) {

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await axios.delete(`http://localhost:3000/employees/${id}`);
      fetchEmployees();
    }
  };

  return (
    <table border="1" className="w-full text-center">

      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Position</th>
          <th>Salary</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {employees.map((emp) => (
          <tr key={emp.id}>
            <td>{emp.name}</td>
            <td>{emp.email}</td>
            <td>{emp.department}</td>
            <td>{emp.position}</td>
            <td>{emp.salary}</td>

            <td>
              <button className="border border-2 border-blue bg-blue-100 rounded-[5px] mr-2" onClick={() => setEditData(emp)}>Edit</button>
              <button className="border border-2 border-blue bg-blue-100 rounded-[5px]" onClick={() => handleDelete(emp.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>

    </table>
  )
}

export default EmployeeList