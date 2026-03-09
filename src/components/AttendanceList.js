import { useEffect, useState } from "react";

const AttendanceList = ({ records, employees, refresh }) => {
  const [empName, setEmpName] = useState("");
  const [empId, setEmpId] = useState("");

  const handleChange = (e) => {
    const { value } = e.target;
    setEmpId(value);

    const employee = employees.find((emp) => emp.id == value);
    if (employee) {
      setEmpName(employee.full_name);
    }

    refresh(value);
  };

  return (
    <div className="p-3 md:p-5 border rounded-lg mt-4 bg-white shadow-sm">
      
      <h2 className="text-lg md:text-xl font-bold mb-3">
        Attendance Records
      </h2>

      {/* Employee Select */}
      <div className="mb-3">
        <select
          className="border p-2 w-full rounded text-sm md:text-base"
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

      {/* Table Wrapper for Mobile Scroll */}
      <div className="overflow-x-auto">
        <table className="w-full border min-w-[400px] text-sm md:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border text-left">Employee</th>
              <th className="p-2 border text-left">Date</th>
              <th className="p-2 border text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {records.map((rec) => (
              <tr key={rec.id} className="hover:bg-gray-50">
                <td className="p-2 border">{empName}</td>
                <td className="p-2 border">{rec.date}</td>
                <td className="p-2 border">{rec.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default AttendanceList;