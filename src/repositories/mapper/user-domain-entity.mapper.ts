import { Injectable } from '@nestjs/common';
import { UserDomain } from 'src/domain/user.domain';
import { UserEntity } from '../entities/user.entity';

@Injectable()
export class UserDomainEntityMapper {
  entityToDomain(entity: UserEntity): UserDomain {
    const domain = new UserDomain();
    domain.id = entity.id;
    domain.tenantId = entity.tenantId;
    domain.name = entity.name;
    domain.email = entity.email;
    domain.password = entity.password;
    domain.createdAt = entity.createdAt;
    domain.updatedAt = entity.updatedAt;
    return domain;
  }

  entitiesToDomains(entities: UserEntity[]): UserDomain[] {
    return entities.map((e) => this.entityToDomain(e));
  }

  domainToEntity(domain: UserDomain): UserEntity {
    const entity = new UserEntity();
    entity.id = domain.id;
    entity.tenantId = domain.tenantId;
    entity.name = domain.name;
    entity.email = domain.email;
    entity.password = domain.password ?? '';
    return entity;
  }
}
