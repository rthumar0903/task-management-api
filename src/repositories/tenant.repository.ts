import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TenantEntity } from './entities/tenant.entity';
import { TenantDomain } from 'src/domain/tenant.domain';
import { TenantDomainEntityMapper } from './mapper/tenant-domain-entity.mapper';

@Injectable()
export class TenantRepository {
  constructor(
    @InjectRepository(TenantEntity)
    private readonly repo: Repository<TenantEntity>,
    private readonly mapper: TenantDomainEntityMapper,
  ) {}

  async create(domain: TenantDomain): Promise<TenantDomain> {
    const entity = this.mapper.domainToEntity(domain);
    const saved = await this.repo.save(entity);
    return this.mapper.entityToDomain(saved);
  }

  async findById(id: string): Promise<TenantDomain | null> {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) return null;
    return this.mapper.entityToDomain(entity);
  }

  async findByIdentifier(identifier: string): Promise<TenantDomain | null> {
    const entity = await this.repo.findOne({ where: { identifier } });
    if (!entity) return null;
    return this.mapper.entityToDomain(entity);
  }
}
