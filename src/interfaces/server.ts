import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { TaskController } from './controllers/TaskController';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

const taskController = new TaskController();

app.post('/tasks/:id/complete', (req, res) => taskController.completeTask(req, res));

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
