import { TaskRepository } from '../../domain/repositories/TaskRepository';
import { TaskId } from '../../domain/value-objects/TaskId';
import { TaskDTO } from '../dtos/TaskDTO';

export class CompleteTaskUseCase {
  constructor(private taskRepository: TaskRepository) {}

  async execute(dto: { id: string }): Promise<TaskDTO | null> {
    const taskId = new TaskId(dto.id);
    const task = await this.taskRepository.findById(taskId);
    if (!task) {
      return null;
    }
    task.complete();
    await this.taskRepository.save(task);
    return {
      id: task.id,
      title: task.title,
      completed: task.completed
    };
  }
}
