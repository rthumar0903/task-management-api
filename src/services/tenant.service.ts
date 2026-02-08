import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { TenantDomain } from 'src/domain/tenant.domain';
import { TenantRepository } from 'src/repositories/tenant.repository';

@Injectable()
export class TenantService {
  constructor(private readonly tenantRepository: TenantRepository) {}

  async register(name: string, identifier: string): Promise<TenantDomain> {
    const existing = await this.tenantRepository.findByIdentifier(identifier);
    if (existing) {
      throw new ConflictException(
        `Tenant with identifier '${identifier}' already exists`,
      );
    }
    const domain = new TenantDomain();
    domain.id = randomUUID();
    domain.name = name;
    domain.identifier = identifier;
    return this.tenantRepository.create(domain);
  }

  async getTenantById(id: string): Promise<TenantDomain> {
    const tenant = await this.tenantRepository.findById(id);
    if (!tenant) {
      throw new NotFoundException(`Tenant with ID ${id} not found`);
    }
    return tenant;
  }
}
