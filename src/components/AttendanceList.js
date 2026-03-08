import { useEffect, useState } from "react";


const AttendanceList = ({ records, employees, refresh }) => {
    const [empName, setEmpName] = useState('');
    const [empId, setEmpId] = useState(0);

    const handleChange = (e) => {
        const {value} = e.target;
        setEmpId(value);
        const employeeIndex = employees.findIndex((emp) => emp.id == value);
        setEmpName(employees[employeeIndex].full_name);
        refresh(value);
    }

  return (
    <div className="p-4 border rounded mt-4">
      <h2 className="text-xl font-bold mb-3">Attendance Records</h2>
      
      <div>
        <select
          className="border p-2 w-full mb-2"
          value={empId}
          onChange={handleChange}
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.full_name}
            </option>
          ))}
        </select>

      </div>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Employee</th>
            <th className="p-2 border">Date</th>
            <th className="p-2 border">Status</th>
          </tr>
        </thead>

        <tbody>
          { records.map((rec) => (
            <tr key={rec.id}>
              <td className="p-2 border">{empName}</td>
              <td className="p-2 border">{rec.date}</td>
              <td className="p-2 border">{rec.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceList;