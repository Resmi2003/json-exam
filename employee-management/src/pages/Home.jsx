import axios from "axios";
import React, { useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";


function Home(){

    const[employees,setEmployees]=useState([]);
    const[editData,setEditData]=useState(null);
    const[search,setSearch]=useState("");

    const fetchEmployees = async () => {
    const res = await axios.get("http://localhost:3000/employees");
     setEmployees(res.data);
  };

        useEffect(() => {
        fetchEmployees();
         }, []);


         const filteredEmployees = employees.filter((emp)=>
            emp.name.toLowerCase().includes(search.toLowerCase())
        );




    return(
            <div className="p-5">
                <h2 className="text-xl font-bold mb-3">Employee Management</h2>
                
                <input className="border p-2 mb-3 w-full" placeholder="Search by Name" value={search} onChange={(e)=>setSearch(e.target.value)} />
                <EmployeeForm fetchEmployees={fetchEmployees} editData={editData} setEditData={setEditData}/>
                <EmployeeList employees={filteredEmployees} fetchEmployees={fetchEmployees} setEditData={setEditData}/>


            </div>

        )


}

export default Home

