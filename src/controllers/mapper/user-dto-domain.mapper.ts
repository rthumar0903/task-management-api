import { Injectable } from '@nestjs/common';
import { UserDomain } from 'src/domain/user.domain';
import { UserResponseDto } from 'src/dto/user-response.dto';

@Injectable()
export class UserDtoDomainMapper {
  domainToResponseDto(domain: UserDomain): UserResponseDto {
    const dto = new UserResponseDto();
    dto.id = domain.id;
    dto.tenantId = domain.tenantId;
    dto.name = domain.name;
    dto.email = domain.email;
    dto.createdAt = domain.createdAt;
    dto.updatedAt = domain.updatedAt;
    return dto;
  }

  domainToLoginUser(domain: UserDomain): {
    id: string;
    tenantId: string;
    name: string;
    email: string;
  } {
    return {
      id: domain.id,
      tenantId: domain.tenantId,
      name: domain.name,
      email: domain.email,
    };
  }
}
