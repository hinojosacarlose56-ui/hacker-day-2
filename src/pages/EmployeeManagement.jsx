import React, { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:5000';

const emptyForm = {
  first_name: '',
  last_name: '',
  email: '',
  birthdate: '',
  salary: ''
};

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
  try {
    const res = await fetch(`${API_BASE}/employees`);
    const data = await res.json();
    // Guard: only set state if we actually got an array
    setEmployees(Array.isArray(data) ? data : []);
  } catch (err) {
    console.error('Failed to load employees', err);
    setEmployees([]); // prevent .map() crash
  }
};

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`${API_BASE}/employees/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      } else {
        await fetch(`${API_BASE}/employees`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
      }
      await fetchEmployees();
      resetForm();
    } catch (err) {
      console.error('Submit error', err);
    }
  };

  const handleEdit = (employee) => {
    setFormData({
      first_name: employee.first_name,
      last_name: employee.last_name,
      email: employee.email,
      // format date to yyyy-mm-dd for the date input
      birthdate: employee.birthdate ? employee.birthdate.split('T')[0] : '',
      salary: employee.salary
    });
    setEditingId(employee.employee_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;
    try {
      await fetch(`${API_BASE}/employees/${id}`, { method: 'DELETE' });
      setEmployees((prev) => prev.filter((emp) => emp.employee_id !== id));
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  return (
    <div>
      <header>
        <h1>Employee Management</h1>
      </header>

      <section className="table-responsive">
        <h2>Employee List</h2>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Birthdate</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.employee_id}>
                <td>{emp.employee_id}</td>
                <td>{emp.first_name}</td>
                <td>{emp.last_name}</td>
                <td>{emp.email}</td>
                <td>{emp.birthdate ? emp.birthdate.split('T')[0] : ''}</td>
                <td>${Number(emp.salary).toLocaleString()}</td>
                <td>
                  <button onClick={() => handleEdit(emp)}>Edit</button>{' '}
                  <button onClick={() => handleDelete(emp.employee_id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <hr />

      <section>
        <h2>{editingId ? 'Edit Employee' : 'Add New Employee'}</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="first_name">First Name:</label>
          <input
            type="text"
            id="first_name"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="last_name">Last Name:</label>
          <input
            type="text"
            id="last_name"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="birthdate">Birthdate:</label>
          <input
            type="date"
            id="birthdate"
            name="birthdate"
            value={formData.birthdate}
            onChange={handleChange}
          />

          <label htmlFor="salary">Salary:</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            step="0.01"
          />

          <button className="btn btn-primary" id="myFormButton" type="submit">
            {editingId ? 'Update Employee' : 'Add Employee'}
          </button>
          {editingId && (
            <button type="button" onClick={resetForm} style={{ marginLeft: '8px' }}>
              Cancel
            </button>
          )}
        </form>
      </section>

      <br />
      <br />
      <hr />

      <footer>
        <p>&copy; 2024 CodeCraft Labs. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default EmployeeManagement;