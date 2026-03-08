export const API_BASE = process.env.REACT_APP_BACKEND_URL;

export const getEmployees = async () => {
  const res = await fetch(`${API_BASE}/employees/`);
  return res.json();
};

export const createEmployee = async (data) => {
  await fetch(`${API_BASE}/employees/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const deleteEmployeeApi = async (id) => {
  await fetch(`${API_BASE}/employees/${id}/`, { method: "DELETE" });
};

export const markAttendanceApi = async (data) => {
  await fetch(`${API_BASE}/attendance/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const getAttendance = async (id) => {
  const response = await fetch(
    `${API_BASE}/attendance/${id}`
  );
  return response.json();
};