import { Request, Response } from 'express';
import { CompleteTaskUseCase } from '../../application/use-cases/CompleteTaskUseCase';
import { InMemoryTaskRepository } from '../../infrastructure/repositories/InMemoryTaskRepository';

const taskRepository = new InMemoryTaskRepository();
const completeTaskUseCase = new CompleteTaskUseCase(taskRepository);

export class TaskController {
  async completeTask(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    const result = await completeTaskUseCase.execute({ id });
    if (!result) {
      res.status(404).json({ message: 'Task not found' });
      return;
    }
    res.json(result);
  }
}
