import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { TaskDomain } from 'src/domain/task.domain';
import { TaskRepository } from 'src/repositories/task.repository';
import { UserRepository } from 'src/repositories/user.repository';
import { OpenAIService } from './openai.service';

@Injectable()
export class TaskService {
  constructor(
    private readonly taskRepository: TaskRepository,
    private readonly userRepository: UserRepository,
    private readonly openAIService: OpenAIService,
  ) {}

  async createTask(
    task: TaskDomain,
    tenantId: string,
    userId: string,
  ): Promise<TaskDomain> {
    task.tenantId = tenantId;
    task.userId = userId;
    return this.taskRepository.createTask(task);
  }

  async getTasks(tenantId: string): Promise<TaskDomain[]> {
    return this.taskRepository.getTasks(tenantId);
  }

  async getTasksAssignedToMe(
    tenantId: string,
    userId: string,
  ): Promise<TaskDomain[]> {
    return this.taskRepository.getTasksAssignedToUser(tenantId, userId);
  }

  async getTasksAssignedToMePaginated(
    tenantId: string,
    userId: string,
    page: number,
    limit: number,
  ): Promise<{ data: TaskDomain[]; total: number; page: number; limit: number }> {
    const skip = (page - 1) * limit;
    const { tasks, total } =
      await this.taskRepository.getTasksAssignedToUserPaginated(
        tenantId,
        userId,
        skip,
        limit,
      );
    return { data: tasks, total, page, limit };
  }

  async getTaskById(id: number, tenantId: string): Promise<TaskDomain> {
    const task = await this.taskRepository.getTaskById(id, tenantId);
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return task;
  }

  async updateTask(
    id: number,
    tenantId: string,
    taskUpdates: Partial<TaskDomain>,
  ): Promise<TaskDomain> {
    const updatedTask = await this.taskRepository.updateTask(
      id,
      tenantId,
      taskUpdates,
    );
    if (!updatedTask) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }
    return updatedTask;
  }

  async assignTask(
    taskId: number,
    tenantId: string,
    assigneeUserId: string,
  ): Promise<TaskDomain> {
    const assignee = await this.userRepository.findByIdAndTenantId(
      assigneeUserId,
      tenantId,
    );
    if (!assignee) {
      throw new BadRequestException(
        'Assignee user not found or does not belong to your tenant',
      );
    }
    const updatedTask = await this.taskRepository.updateTask(taskId, tenantId, {
      assignedToUserId: assigneeUserId,
    });
    if (!updatedTask) {
      throw new NotFoundException(`Task with ID ${taskId} not found`);
    }
    return updatedTask;
  }

  async suggestPriorityTask(tenantId: string): Promise<TaskDomain> {
    const allTasks = await this.taskRepository.getTasks(tenantId);

    // Filter out completed tasks
    const activeTasks = allTasks.filter(
      (task) => task.status.toLowerCase() !== 'completed',
    );

    if (activeTasks.length === 0) {
      throw new NotFoundException('No active tasks found');
    }

    // Use OpenAI to suggest the priority task
    const suggestedTask = await this.openAIService.suggestPriorityTask(
      activeTasks,
    );

    if (!suggestedTask) {
      throw new NotFoundException('Could not determine priority task');
    }

    return suggestedTask;
  }
}
