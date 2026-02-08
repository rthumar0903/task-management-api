import { ApiProperty } from '@nestjs/swagger';

export class TenantResponseDto {
  @ApiProperty({ description: 'Tenant ID', example: 'uuid' })
  id: string;

  @ApiProperty({ description: 'Tenant name', example: 'Acme Corp' })
  name: string;

  @ApiProperty({ description: 'Tenant identifier', example: 'acme-corp' })
  identifier: string;

  @ApiProperty({ description: 'Created at' })
  createdAt: Date;

  @ApiProperty({ description: 'Updated at' })
  updatedAt: Date;
}
