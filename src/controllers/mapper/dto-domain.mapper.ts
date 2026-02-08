import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from 'src/dto/create-task.dto';
import { UpdateTaskDto } from 'src/dto/update-task.dto';
import { TaskDomain } from 'src/domain/task.domain';
import { TaskResponseDto } from 'src/dto/task-response.dto';

@Injectable()
export class DtoDomainMapper {
  // Map DTO to Domain
  dtoToDomain(dto: CreateTaskDto | UpdateTaskDto): Partial<TaskDomain> {
    const domain: Partial<TaskDomain> = {};
    if (dto.title !== undefined) domain.title = dto.title;
    if (dto.description !== undefined) domain.description = dto.description;
    if (dto.priority !== undefined) domain.priority = dto.priority;
    if (dto.dueDate !== undefined) domain.dueDate = dto.dueDate;
    if (dto.status !== undefined) domain.status = dto.status;
    if (dto.tags !== undefined) domain.tags = dto.tags;
    if (dto.comments !== undefined) domain.comments = dto.comments;
    return domain;
  }

  // Map array of DTOs to Domains
  dtosToDomains(dtos: CreateTaskDto[]): Partial<TaskDomain>[] {
    return dtos.map((dto) => this.dtoToDomain(dto));
  }

  // Map Domain to DTO
  domainToDto(domain: TaskDomain): TaskResponseDto {
    const dto = new TaskResponseDto();
    dto.id = domain.id;
    dto.assignedToUserId = domain.assignedToUserId ?? null;
    dto.title = domain.title;
    dto.description = domain.description;
    dto.priority = domain.priority;
    dto.dueDate = domain.dueDate;
    dto.status = domain.status;
    dto.tags = domain.tags;
    dto.comments = domain.comments || [];
    dto.createdAt = domain.createdAt;
    dto.updatedAt = domain.updatedAt;
    return dto;
  }

  // Map array of Domains to DTOs
  domainsToDto(domains: TaskDomain[]): CreateTaskDto[] {
    return domains.map((domain) => this.domainToDto(domain));
  }
}
