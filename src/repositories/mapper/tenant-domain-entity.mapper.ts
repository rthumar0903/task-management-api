import { Injectable } from '@nestjs/common';
import { TenantDomain } from 'src/domain/tenant.domain';
import { TenantEntity } from '../entities/tenant.entity';

@Injectable()
export class TenantDomainEntityMapper {
  entityToDomain(entity: TenantEntity): TenantDomain {
    const domain = new TenantDomain();
    domain.id = entity.id;
    domain.name = entity.name;
    domain.identifier = entity.identifier;
    domain.createdAt = entity.createdAt;
    domain.updatedAt = entity.updatedAt;
    return domain;
  }

  entitiesToDomains(entities: TenantEntity[]): TenantDomain[] {
    return entities.map((e) => this.entityToDomain(e));
  }

  domainToEntity(domain: TenantDomain): TenantEntity {
    const entity = new TenantEntity();
    entity.id = domain.id;
    entity.name = domain.name;
    entity.identifier = domain.identifier;
    return entity;
  }
}
