import React, { useState } from "react";
import { markAttendanceApi } from "../api";

export default function AttendanceForm({ employees, refresh }) {
  const [attendance, setAttendance] = useState({
    employee: "",
    date: "",
    status: "Present",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(attendance)
    await markAttendanceApi(attendance);

    setAttendance({ employee: "", date: "", status: "Present" });

    refresh();
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h2 className="text-xl font-semibold mb-4">Mark Attendance</h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          className="border p-2 w-full"
          value={attendance.employee}
          onChange={(e) =>
            setAttendance({ ...attendance, employee: parseInt(e.target.value) })
          }
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.full_name}
            </option>
          ))}
        </select>

        <input
          type="date"
          className="border p-2 w-full"
          value={attendance.date}
          onChange={(e) =>
            setAttendance({ ...attendance, date: e.target.value })
          }
        />

        <select
          className="border p-2 w-full"
          value={attendance.status}
          onChange={(e) =>
            setAttendance({ ...attendance, status: e.target.value })
          }
        >
          <option value={"Present"}>Present</option>
          <option value={"Absent"}>Absent</option>
        </select>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Mark Attendance
        </button>
      </form>
    </div>
  );
}