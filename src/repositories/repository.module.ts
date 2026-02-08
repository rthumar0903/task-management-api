import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { TenantEntity } from './entities/tenant.entity';
import { UserEntity } from './entities/user.entity';
import { TaskRepository } from './task.repository';
import { TenantRepository } from './tenant.repository';
import { UserRepository } from './user.repository';
import { Module } from '@nestjs/common';
import { DomainEntityMapper } from './mapper/domain-entity.mapper';
import { TenantDomainEntityMapper } from './mapper/tenant-domain-entity.mapper';
import { UserDomainEntityMapper } from './mapper/user-domain-entity.mapper';

@Module({
  imports: [
    TypeOrmModule.forFeature([TaskEntity, TenantEntity, UserEntity]),
  ],
  providers: [
    TaskRepository,
    TenantRepository,
    UserRepository,
    DomainEntityMapper,
    TenantDomainEntityMapper,
    UserDomainEntityMapper,
  ],
  exports: [
    TaskRepository,
    TenantRepository,
    UserRepository,
    TypeOrmModule,
  ],
})
export class RepositoryModule {}
