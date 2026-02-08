import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { UserDomain } from 'src/domain/user.domain';
import { UserDomainEntityMapper } from './mapper/user-domain-entity.mapper';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repo: Repository<UserEntity>,
    private readonly mapper: UserDomainEntityMapper,
  ) {}

  async create(domain: UserDomain): Promise<UserDomain> {
    const entity = this.mapper.domainToEntity(domain);
    const saved = await this.repo.save(entity);
    return this.mapper.entityToDomain(saved);
  }

  async findById(id: string): Promise<UserDomain | null> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) return null;
    return this.mapper.entityToDomain(entity);
  }

  async findByEmailAndTenantId(
    email: string,
    tenantId: string,
  ): Promise<UserDomain | null> {
    const entity = await this.repo.findOne({
      where: { email, tenantId },
    });
    if (!entity) return null;
    return this.mapper.entityToDomain(entity);
  }

  async findByIdAndTenantId(
    id: string,
    tenantId: string,
  ): Promise<UserDomain | null> {
    const entity = await this.repo.findOne({
      where: { id, tenantId },
    });
    if (!entity) return null;
    return this.mapper.entityToDomain(entity);
  }
}
