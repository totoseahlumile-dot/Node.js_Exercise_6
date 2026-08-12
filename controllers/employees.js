

import pool from '../config/db.js';

// a. GET all employees
const getEmployees = async () => {
  try {
    let [rows] = await pool.query('SELECT * FROM employees');
    return rows;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

// b. GET a single employee by primary key
const getEmployeeById = async (id) => {
  try {
    let [rows] = await pool.query(
      'SELECT * FROM employees WHERE employee_id = ?',
      [id]
    );
    return rows;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

// c. INSERT a new employee
const createEmployee = async (first_name, last_name, email, phone_number, salary, department_id) => {
  try {
    let [result] = await pool.query(
      'INSERT INTO employees (first_name, last_name, email, phone_number, salary, department_id) VALUES (?, ?, ?, ?, ?, ?)',
      [first_name, last_name, email, phone_number, salary, department_id]
    );
    return result;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

// d. DELETE a single employee by primary key
const deleteEmployee = async (id) => {
  try {
    let [result] = await pool.query(
      'DELETE FROM employees WHERE employee_id = ?',
      [id]
    );
    return result;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

// e. DELETE all employees
const deleteAllEmployees = async () => {
  try {
    let [result] = await pool.query('DELETE FROM employees');
    return result;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

// f. BONUS: employees whose department is located in South Africa
// This is a JOIN - employees.department_id matches departments.department_id,
// then we filter on departments.location.
const getEmployeesInSouthAfrica = async () => {
  try {
    let [rows] = await pool.query(
      `SELECT employees.*, departments.department_name, departments.location
       FROM employees
       JOIN departments
       ON employees.department_id = departments.department_id
       WHERE departments.location = 'South Africa'`
    );
    return rows;
  } catch (error) {
    console.log(error);
    return 'err';
  }
};

export {
  getEmployees,
  getEmployeeById,
  createEmployee,
  deleteEmployee,
  deleteAllEmployees,
  getEmployeesInSouthAfrica,
};
