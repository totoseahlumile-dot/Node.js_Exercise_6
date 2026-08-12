
import express from 'express';
import employeesRouter from './routes/employees.js';

const app = express();
const PORT = 9091; 

app.use(express.json());

app.use('/employees', employeesRouter);

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
