import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { Repository } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { TaskDomain } from 'src/domain/task.domain';
import { DomainEntityMapper } from './mapper/domain-entity.mapper';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepository: Repository<TaskEntity>,
    private readonly domainEntityMapper: DomainEntityMapper,
  ) {}

  async createTask(task: TaskDomain): Promise<TaskDomain> {
    const newTask = this.domainEntityMapper.domainToEntity(task);
    const savedTask = await this.taskRepository.save(newTask);
    return this.domainEntityMapper.entityToDomain(savedTask);
  }

  async getTasks(tenantId: string): Promise<TaskDomain[]> {
    const tasks = await this.taskRepository.find({
      where: { tenantId },
    });
    return this.domainEntityMapper.entitiesToDomains(tasks);
  }

  async getTasksAssignedToUser(
    tenantId: string,
    userId: string,
  ): Promise<TaskDomain[]> {
    const tasks = await this.taskRepository.find({
      where: { tenantId, assignedToUserId: userId },
    });
    return this.domainEntityMapper.entitiesToDomains(tasks);
  }

  async getTasksAssignedToUserPaginated(
    tenantId: string,
    userId: string,
    skip: number,
    take: number,
  ): Promise<{ tasks: TaskDomain[]; total: number }> {
    const [entities, total] = await this.taskRepository.findAndCount({
      where: { tenantId, assignedToUserId: userId },
      skip,
      take,
      order: { createdAt: 'DESC' },
    });
    return {
      tasks: this.domainEntityMapper.entitiesToDomains(entities),
      total,
    };
  }

  async getTaskById(id: number, tenantId: string): Promise<TaskDomain | null> {
    const task = await this.taskRepository.findOne({
      where: { id, tenantId },
    });
    if (!task) {
      return null;
    }
    return this.domainEntityMapper.entityToDomain(task);
  }

  async updateTask(
    id: number,
    tenantId: string,
    taskUpdates: Partial<TaskDomain>,
  ): Promise<TaskDomain | null> {
    const existingTask = await this.taskRepository.findOne({
      where: { id, tenantId },
    });
    if (!existingTask) {
      return null;
    }
    const updatedTask = { ...existingTask, ...taskUpdates };
    const savedTask = await this.taskRepository.save(updatedTask);
    return this.domainEntityMapper.entityToDomain(savedTask);
  }
}
