import { TaskManagementController } from './task-management.controller';
import { TenantController } from './tenant.controller';
import { UserController } from './user.controller';
import { Module } from '@nestjs/common';
import { ServiceModule } from 'src/services/service.module';
import { AuthModule } from 'src/auth/auth.module';
import { DtoDomainMapper } from './mapper/dto-domain.mapper';
import { TenantDtoDomainMapper } from './mapper/tenant-dto-domain.mapper';
import { UserDtoDomainMapper } from './mapper/user-dto-domain.mapper';

@Module({
  imports: [ServiceModule, AuthModule],
  controllers: [
    TaskManagementController,
    TenantController,
    UserController,
  ],
  providers: [
    DtoDomainMapper,
    TenantDtoDomainMapper,
    UserDtoDomainMapper,
  ],
})
export class ControllerModule {}
