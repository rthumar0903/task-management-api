import { Injectable } from '@nestjs/common';
import { TaskDomain } from 'src/domain/task.domain';
import { TaskEntity } from '../entities/task.entity';

@Injectable()
export class DomainEntityMapper {
  // Map Entity to Domain
  entityToDomain(entity: TaskEntity): TaskDomain {
    const domain = new TaskDomain();
    domain.id = entity.id;
    domain.tenantId = entity.tenantId;
    domain.userId = entity.userId;
    domain.assignedToUserId = entity.assignedToUserId ?? undefined;
    domain.title = entity.title;
    domain.description = entity.description;
    domain.priority = entity.priority;
    domain.dueDate = entity.dueDate;
    domain.status = entity.status;
    domain.tags = entity.tags;
    domain.comments = entity.comments || [];
    domain.createdAt = entity.createdAt;
    domain.updatedAt = entity.updatedAt;
    return domain;
  }

  // Map array of Entities to Domains
  entitiesToDomains(entities: TaskEntity[]): TaskDomain[] {
    return entities.map((entity) => this.entityToDomain(entity));
  }

  // Map Domain to Entity
  domainToEntity(domain: TaskDomain): TaskEntity {
    const entity = new TaskEntity();
    if (domain.id) {
      entity.id = domain.id;
    }
    if (domain.tenantId) entity.tenantId = domain.tenantId;
    if (domain.userId) entity.userId = domain.userId;
    if (domain.assignedToUserId !== undefined)
      entity.assignedToUserId = domain.assignedToUserId ?? null;
    entity.title = domain.title;
    entity.description = domain.description;
    entity.priority = domain.priority;
    entity.dueDate = domain.dueDate;
    entity.status = domain.status;
    entity.tags = domain.tags;
    entity.comments = domain.comments || [];
    return entity;
  }

  // Map array of Domains to Entities
  domainsToEntities(domains: TaskDomain[]): TaskEntity[] {
    return domains.map((domain) => this.domainToEntity(domain));
  }
}
