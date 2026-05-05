import { Task } from '../entities/Task';
import { TaskId } from '../value-objects/TaskId';

export interface TaskRepository {
  findById(id: TaskId): Promise<Task | null>;
  save(task: Task): Promise<void>;
  deleteById(id: TaskId): Promise<void>;
}
