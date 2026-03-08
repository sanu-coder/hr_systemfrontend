// ================= components/EmployeeList.js =================
import React from "react";
import { deleteEmployeeApi } from "../api";

export default function EmployeeList({ employees, refresh }) {
  const removeEmployee = async (id) => {
    await deleteEmployeeApi(id);
    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow mt-8">
      <h2 className="text-xl font-semibold mb-4">Employees</h2>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Employee ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Department</th>
            <th className="p-2 border">Action</th>
          </tr>
        </thead>
<tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="border-t">
              <td className="p-2 border">{emp.employee_id}</td>
              <td className="p-2 border">{emp.full_name}</td>
              <td className="p-2 border">{emp.email}</td>
              <td className="p-2 border">{emp.department}</td>
              <td className="p-2 border">
                <button
                  onClick={() => removeEmployee(emp.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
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