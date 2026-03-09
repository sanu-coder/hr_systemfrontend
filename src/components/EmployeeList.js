// ================= components/EmployeeList.js =================
import React from "react";
import { deleteEmployeeApi } from "../api";

export default function EmployeeList({ employees, refresh }) {

  const removeEmployee = async (id) => {
    await deleteEmployeeApi(id);
    refresh();
  };

  return (
    <div className="bg-white p-4 md:p-6 rounded-2xl shadow mt-6 md:mt-8">

      <h2 className="text-lg md:text-xl font-semibold mb-4">
        Employees
      </h2>

      {/* Mobile scroll wrapper */}
      <div className="overflow-x-auto">

        <table className="w-full border min-w-[600px] text-sm md:text-base">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border text-left">Employee ID</th>
              <th className="p-2 border text-left">Name</th>
              <th className="p-2 border text-left">Email</th>
              <th className="p-2 border text-left">Department</th>
              <th className="p-2 border text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t hover:bg-gray-50">
                <td className="p-2 border">{emp.employee_id}</td>
                <td className="p-2 border">{emp.full_name}</td>
                <td className="p-2 border break-all">{emp.email}</td>
                <td className="p-2 border">{emp.department}</td>
                <td className="p-2 border">
                  <button
                    onClick={() => removeEmployee(emp.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}