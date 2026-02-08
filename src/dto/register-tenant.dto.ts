import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class RegisterTenantDto {
  @ApiProperty({ description: 'Tenant name', example: 'Acme Corp' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({
    description: 'Unique tenant identifier (slug)',
    example: 'acme-corp',
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  identifier: string;
}
