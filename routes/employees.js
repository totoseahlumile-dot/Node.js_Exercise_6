

import express from 'express';
import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  deleteEmployee,
  deleteAllEmployees,
  getEmployeesInSouthAfrica,
} from '../controllers/employees.js';

const router = express.Router()

// a. GET all employees
router.get('/', async (req, res) => {
  const employees = await getEmployees();
  res.json({ employees });
});

// b. GET a single employee by primary key
router.get('/:id', async (req, res) => {
  const employee = await getEmployeeById(req.params.id);
  res.json({ employee });
});

// c. POST (insert) a new employee
router.post('/', async (req, res) => {
  const { first_name, last_name, email, phone_number, salary, department_id } = req.body;
  const result = await createEmployee(first_name, last_name, email, phone_number, salary, department_id);
  res.json({ message: 'Employee created', result });
});

// d. DELETE a single employee by primary key
router.delete('/:id', async (req, res) => {
  const result = await deleteEmployee(req.params.id);
  res.json({ message: 'Employee deleted', result });
});

// e. DELETE all employees

router.delete('/', async (req, res) => {
  const result = await deleteAllEmployees();
  res.json({ message: 'All employees deleted', result });
});

// f. BONUS: employees in departments located in South Africa
router.get('/south-africa', async (req, res) => {
  const employees = await getEmployeesInSouthAfrica();
  res.json({ employees });
});



export default router;
