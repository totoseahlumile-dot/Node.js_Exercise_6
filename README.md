# PICK 'n STEAL API - Node.js Exercise 6

## Order of operations
1. Run `setup.sql` in MySQL Workbench against `pick_n_steal` FIRST (creates departments,
   alters employees, inserts data). Check the SELECT statements at the bottom show the
   right data before moving to the code.
2. `npm install`
3. `npm start` (runs on http://localhost:9091)

## Folder structure (MVC)
- `config/db.js` - database connection
- `controllers/employees.js` - the "Model": every query lives here as its own function
- `routes/employees.js` - the "Controller/View" layer: routes call the model functions
- `index.js` - wires it together

## Test in Thunder Client
- GET `http://localhost:9091/employees` - all employees
- GET `http://localhost:9091/employees/1` - single employee
- POST `http://localhost:9091/employees` - body: `{ "first_name": "Sipho", "last_name": "Nkosi", "email": "sipho@example.com", "phone_number": "555-9999", "salary": 65000, "department_id": 1 }`
- DELETE `http://localhost:9091/employees/1` - delete one
- DELETE `http://localhost:9091/employees` - delete ALL (careful testing this one - reinsert test data after)
- GET `http://localhost:9091/employees/south-africa` - bonus: employees in SA departments
# Node.js_Exercise_6
