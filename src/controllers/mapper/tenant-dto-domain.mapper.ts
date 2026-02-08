import { Injectable } from '@nestjs/common';
import { RegisterTenantDto } from 'src/dto/register-tenant.dto';
import { TenantDomain } from 'src/domain/tenant.domain';
import { TenantResponseDto } from 'src/dto/tenant-response.dto';

@Injectable()
export class TenantDtoDomainMapper {
  registerDtoToDomain(dto: RegisterTenantDto): Partial<TenantDomain> {
    const domain: Partial<TenantDomain> = {};
    if (dto.name !== undefined) domain.name = dto.name;
    if (dto.identifier !== undefined) domain.identifier = dto.identifier;
    return domain;
  }

  domainToResponseDto(domain: TenantDomain): TenantResponseDto {
    const dto = new TenantResponseDto();
    dto.id = domain.id;
    dto.name = domain.name;
    dto.identifier = domain.identifier;
    dto.createdAt = domain.createdAt;
    dto.updatedAt = domain.updatedAt;
    return dto;
  }
}
