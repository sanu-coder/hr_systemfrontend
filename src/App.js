import React, { useEffect, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import AttendanceForm from "./components/AttendanceForm";
import { getAttendance, getEmployees } from "./api";
import AttendanceList from "./components/AttendanceList";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [records, setRecords] = useState([]);

  const loadAttendance = async (id) => {
    const data = await getAttendance(id);
    console.log(data)
    setRecords(data);
  };

  const fetchEmployees = async () => {
    const data = await getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    fetchEmployees();
    loadAttendance();
  }, []);
  
 return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">HR Management System</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EmployeeForm refresh={fetchEmployees} />
        <AttendanceForm employees={employees} refresh={loadAttendance} />
      </div>

      <EmployeeList employees={employees} refresh={fetchEmployees} />
      <AttendanceList records={records} employees={employees} refresh={loadAttendance}/>
    </div>
  );
}