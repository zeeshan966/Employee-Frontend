const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const EMPLOYEE_URL = `${API_BASE_URL}/employees`;

async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    });
  } catch {
    throw new Error(
      'Unable to reach the server. Check that the backend is running and try again.',
    );
  }

  let result;
  try {
    result = await response.json();
  } catch {
    throw new Error('The server returned an invalid response.');
  }

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'The request could not be completed.');
  }

  return result.data;
}

export function getEmployees(filters = {}, options = {}) {
  const query = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) query.set(key, value);
  });
  const queryString = query.toString();
  return request(
    `${EMPLOYEE_URL}${queryString ? `?${queryString}` : ''}`,
    options,
  );
}

export function getEmployee(id) {
  return request(`${EMPLOYEE_URL}/${encodeURIComponent(id)}`);
}

export function createEmployee(employee) {
  return request(EMPLOYEE_URL, {
    method: 'POST',
    body: JSON.stringify(employee),
  });
}

export function updateEmployee(id, employee) {
  return request(`${EMPLOYEE_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(employee),
  });
}

export function deleteEmployee(id) {
  return request(`${EMPLOYEE_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
